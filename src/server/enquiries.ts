import { createHmac, randomBytes } from 'node:crypto';
import { isIP } from 'node:net';
import { enquirySchema, errorsFor } from '../lib/validation';
import type { Config } from './config';
import type { Store, LeadData } from './contracts';
const MAX_BYTES = 16384;
export const reply = (
  status: number,
  body: object,
  headers: Record<string, string> = {},
) =>
  Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  });
function canonical(value: unknown): string {
  if (Array.isArray(value)) return JSON.stringify(value.map(canonical));
  if (value && typeof value === 'object')
    return JSON.stringify(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, canonical(v)]),
    );
  return JSON.stringify(value);
}
async function readBody(request: Request) {
  if (Number(request.headers.get('content-length')) > MAX_BYTES)
    throw new Error('large');
  const reader = request.body?.getReader();
  if (!reader) throw new Error('invalid');
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BYTES) {
      await reader.cancel();
      throw new Error('large');
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown;
}
export async function handleEnquiry(
  request: Request,
  config: Config | null,
  makeStore: () => Store,
  now = Date.now(),
): Promise<Response> {
  if (
    !/^application\/json(?:\s*;|$)/i.test(
      request.headers.get('content-type') ?? '',
    )
  )
    return reply(415, { error: 'Send this enquiry as JSON.' });
  if (!config)
    return reply(503, {
      error: 'Enquiries are temporarily unavailable. Please try again later.',
    });
  if (
    request.headers.get('origin') !== new URL(config.SITE_URL).origin ||
    request.headers.get('sec-fetch-site') === 'cross-site'
  )
    return reply(403, { error: 'Please submit through this website.' });
  const ip = request.headers.get(config.TRUSTED_IP_HEADER)?.trim();
  if (!ip || !isIP(ip))
    return reply(503, {
      error: 'Enquiries are temporarily unavailable. Please try again later.',
    });
  let raw: unknown;
  try {
    raw = await readBody(request);
  } catch (e) {
    return reply((e as Error).message === 'large' ? 413 : 400, {
      error:
        (e as Error).message === 'large'
          ? 'Your enquiry is too large. Please shorten it.'
          : 'The request could not be read.',
    });
  }
  const result = enquirySchema.safeParse(raw);
  if (!result.success)
    return reply(422, {
      error: 'Please check the highlighted fields.',
      fields: errorsFor(result.error),
    });
  const data = result.data;
  const hash = (s: string) =>
    createHmac('sha256', config.RATE_LIMIT_SECRET).update(s).digest('hex');
  const requestHash = hash(canonical(data));
  try {
    const store = makeStore();
    const window = Math.floor(now / (config.RATE_LIMIT_WINDOW_SECONDS * 1000));
    let reserved = false;
    for (let slot = 0; slot < config.RATE_LIMIT_MAX; slot++) {
      const id = hash(`limiter:${window}:${ip}:${slot}`).slice(0, 32);
      if (
        await store.reserve(
          id,
          new Date(
            (window + 2) * config.RATE_LIMIT_WINDOW_SECONDS * 1000,
          ).toISOString(),
        )
      ) {
        reserved = true;
        break;
      }
    }
    if (!reserved)
      return reply(
        429,
        {
          error:
            'Too many enquiries from this connection. Please wait before trying again.',
        },
        { 'Retry-After': String(config.RATE_LIMIT_WINDOW_SECONDS) },
      );
    const existing = await store.get(data.submissionId);
    if (existing)
      return existing.requestHash === requestHash
        ? reply(200, { reference: existing.reference })
        : reply(409, {
            error:
              'This submission reference is already used for a different request. Start a new enquiry.',
          });
    const details = data.details;
    const lead: LeadData = {
      reference: `PS-${randomBytes(12).toString('hex').toUpperCase()}`,
      requestHash,
      category: data.category,
      status: 'new',
      sourcePath: data.sourcePath,
      name: data.name,
      email: data.email,
      phone: data.phone ?? '',
      organisation: data.organisation ?? '',
      city: data.city ?? '',
      country: data.country ?? '',
      message: data.message,
      detailsJson: JSON.stringify(details),
      privacyVersion: config.PRIVACY_NOTICE_VERSION,
      acknowledgedAt: new Date(now).toISOString(),
      sector: String(details.sector ?? ''),
      location: String(
        details.location ?? details.siteLocation ?? details.depot ?? '',
      ),
      ...(typeof details.fleetSize === 'number'
        ? { fleetSize: details.fleetSize }
        : {}),
      ...(typeof details.estateUnits === 'number'
        ? { estateUnits: details.estateUnits }
        : {}),
    };
    try {
      await store.create(data.submissionId, lead);
    } catch {
      // A concurrent request or an ambiguous network result may already have committed.
      const saved = await store.get(data.submissionId);
      if (saved?.requestHash === requestHash)
        return reply(200, { reference: saved.reference });
      if (saved)
        return reply(409, {
          error:
            'This submission reference is already used for a different request. Start a new enquiry.',
        });
      return reply(503, {
        error:
          'We could not confirm receipt. Retry this same enquiry to avoid duplicates.',
      });
    }
    return reply(201, { reference: lead.reference });
  } catch {
    return reply(503, {
      error:
        'We could not confirm receipt. Your details are still in this form. Please retry.',
    });
  }
}
