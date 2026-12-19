import { z } from 'zod';
const identifier = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,35}$/);
const configSchema = z.object({
  SITE_URL: z
    .url()
    .refine(
      (v) => new URL(v).origin === v.replace(/\/$/, ''),
      'Use the origin only.',
    )
    .refine(
      (v) =>
        v.startsWith('https://') ||
        /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/?$/.test(v),
    ),
  APPWRITE_ENDPOINT: z
    .url()
    .refine(
      (v) => v.startsWith('https://') && v.replace(/\/$/, '').endsWith('/v1'),
    ),
  APPWRITE_PROJECT_ID: identifier,
  APPWRITE_DATABASE_ID: identifier,
  APPWRITE_ENQUIRIES_TABLE_ID: identifier,
  APPWRITE_LIMITER_TABLE_ID: identifier,
  APPWRITE_API_KEY: z.string().min(1),
  RATE_LIMIT_SECRET: z.string().min(32),
  RATE_LIMIT_MAX: z.coerce.number().int().min(1).max(20).default(5),
  RATE_LIMIT_WINDOW_SECONDS: z.coerce
    .number()
    .int()
    .min(60)
    .max(3600)
    .default(600),
  TRUSTED_IP_HEADER: z.enum(['x-real-ip']),
  PROXY_TRUST_CONFIRMED: z.literal('true'),
  PRIVACY_NOTICE_VERSION: z.string().min(1).max(40),
});
export type Config = z.infer<typeof configSchema>;
export function readConfig(
  env: NodeJS.ProcessEnv = process.env,
): Config | null {
  const result = configSchema.safeParse(env);
  return result.success ? result.data : null;
}
export function configProblems(env: NodeJS.ProcessEnv = process.env): string[] {
  const result = configSchema.safeParse(env);
  return result.success
    ? []
    : [...new Set(result.error.issues.map((i) => String(i.path[0])))];
}
