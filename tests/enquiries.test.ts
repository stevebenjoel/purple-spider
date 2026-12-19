import { describe, it, expect } from 'vitest';
import { handleEnquiry } from '../src/server/enquiries';
import { TestStore, config, payload, request } from './helpers';
describe('same-origin durable submission service', () => {
  it('stores separate private fleet and estate leads', async () => {
    const store = new TestStore();
    for (const type of ['fleet', 'estate'] as const) {
      const response = await handleEnquiry(
        request(payload(type)),
        config,
        () => store,
      );
      expect(response.status).toBe(201);
      expect(response.headers.get('cache-control')).toBe('no-store');
      expect(await response.json()).toMatchObject({
        reference: expect.stringMatching(/^PS-[A-F0-9]{24}$/),
      });
    }
    expect([...store.rows.values()].map((r) => r.category)).toEqual([
      'fleet',
      'estate',
    ]);
    for (const row of store.rows.values()) {
      expect(row).not.toHaveProperty('ip');
      expect(row.status).toBe('new');
      expect(row.acknowledgedAt).toMatch(/Z$/);
    }
  });
  it('returns the same reference for a retry', async () => {
    const store = new TestStore();
    const data = payload();
    const first = await (
      await handleEnquiry(request(data), config, () => store)
    ).json();
    const second = await (
      await handleEnquiry(request(data), config, () => store)
    ).json();
    expect(second).toEqual(first);
    expect(store.rows.size).toBe(1);
  });
  it('rejects a reused identifier with changed data', async () => {
    const store = new TestStore();
    const data = payload();
    await handleEnquiry(request(data), config, () => store);
    expect(
      (
        await handleEnquiry(
          request({ ...data, name: 'Changed Name' }),
          config,
          () => store,
        )
      ).status,
    ).toBe(409);
  });
  it('handles concurrent duplicate submissions', async () => {
    const store = new TestStore();
    const data = payload();
    const responses = await Promise.all(
      Array.from({ length: 4 }, () =>
        handleEnquiry(request(data), config, () => store),
      ),
    );
    const results = await Promise.all(responses.map((r) => r.json()));
    expect(new Set(results.map((r) => r.reference)).size).toBe(1);
    expect(store.rows.size).toBe(1);
  });
  it('acknowledges an ambiguous commit only after a matching read', async () => {
    const store = new TestStore();
    store.ambiguous = true;
    expect(
      (await handleEnquiry(request(payload()), config, () => store)).status,
    ).toBe(200);
    expect(store.rows.size).toBe(1);
  });
  it('limits concurrent requests across shared store instances', async () => {
    const store = new TestStore();
    const responses = await Promise.all(
      Array.from({ length: 8 }, () =>
        handleEnquiry(request(payload()), config, () => store),
      ),
    );
    expect(responses.filter((r) => r.status === 201)).toHaveLength(5);
    const throttled = responses.find((r) => r.status === 429)!;
    expect(throttled.headers.get('retry-after')).toBe('600');
    expect([...store.slots].join()).not.toContain('192.0.2.10');
  });
  it('allows the next rate-limit window', async () => {
    const store = new TestStore();
    for (let i = 0; i < 5; i++)
      await handleEnquiry(request(payload()), config, () => store, 600000);
    expect(
      (await handleEnquiry(request(payload()), config, () => store, 1200000))
        .status,
    ).toBe(201);
  });
  it('fails closed without configuration', async () =>
    expect(
      (
        await handleEnquiry(request(payload()), null, () => {
          throw new Error('must not connect');
        })
      ).status,
    ).toBe(503));
  it('returns safe errors when Appwrite is unavailable', async () => {
    const store = new TestStore();
    store.fail = true;
    const response = await handleEnquiry(
      request(payload()),
      config,
      () => store,
    );
    expect(response.status).toBe(503);
    expect(await response.text()).not.toMatch(/private-backend|key|stack/i);
  });
  it.each([
    ['Origin', 'https://evil.test', 403],
    ['Origin', '', 403],
    ['Content-Type', 'text/plain', 415],
    ['x-real-ip', 'unknown', 503],
    ['Sec-Fetch-Site', 'cross-site', 403],
  ])('rejects %s=%s', async (header, value, status) =>
    expect(
      (
        await handleEnquiry(
          request(payload(), { [String(header)]: String(value) }),
          config,
          () => new TestStore(),
        )
      ).status,
    ).toBe(status),
  );
  it('does not trust forwarded-for as a replacement', async () =>
    expect(
      (
        await handleEnquiry(
          request(payload(), {
            'x-real-ip': '',
            'x-forwarded-for': '192.0.2.10',
          }),
          config,
          () => new TestStore(),
        )
      ).status,
    ).toBe(503));
  it('rejects oversized streaming bodies', async () =>
    expect(
      (
        await handleEnquiry(
          request({ ...payload(), message: 'a'.repeat(17000) }),
          config,
          () => new TestStore(),
        )
      ).status,
    ).toBe(413));
  it('rejects malformed JSON', async () => {
    const req = new Request(`${config.SITE_URL}/api/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: config.SITE_URL,
        'x-real-ip': '192.0.2.10',
      },
      body: '{',
    });
    expect(
      (await handleEnquiry(req, config, () => new TestStore())).status,
    ).toBe(400);
  });
  it('never stores invalid fields or honeypots', async () => {
    const store = new TestStore();
    expect(
      (
        await handleEnquiry(
          request({ ...payload(), website: 'spam' }),
          config,
          () => store,
        )
      ).status,
    ).toBe(422);
    expect(store.rows.size).toBe(0);
  });
});
