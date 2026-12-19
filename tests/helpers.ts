import { randomUUID } from 'node:crypto';
import type { Category } from '../src/lib/content';
import type { Config } from '../src/server/config';
import type { Store, LeadData } from '../src/server/contracts';
// Test-only adapter. Never imported by application or provisioning code.
export class TestStore implements Store {
  rows = new Map<string, LeadData>();
  slots = new Set<string>();
  fail = false;
  ambiguous = false;
  async get(id: string) {
    if (this.fail) throw new Error('private-backend-error');
    return this.rows.get(id) ?? null;
  }
  async create(id: string, data: LeadData) {
    if (this.fail) throw new Error('private-backend-error');
    if (this.rows.has(id)) throw new Error('conflict');
    this.rows.set(id, data);
    if (this.ambiguous) throw new Error('network-after-commit');
  }
  async reserve(id: string) {
    if (this.fail) throw new Error('private-backend-error');
    if (this.slots.has(id)) return false;
    this.slots.add(id);
    return true;
  }
}
export const config: Config = {
  SITE_URL: 'https://example.test',
  APPWRITE_ENDPOINT: 'https://appwrite.example.test/v1',
  APPWRITE_PROJECT_ID: 'isolated',
  APPWRITE_DATABASE_ID: 'test',
  APPWRITE_ENQUIRIES_TABLE_ID: 'enquiries',
  APPWRITE_LIMITER_TABLE_ID: 'limits',
  APPWRITE_API_KEY: 'test-only-not-a-real-key',
  RATE_LIMIT_SECRET: 'test-only-shared-secret-with-at-least-32-characters',
  RATE_LIMIT_MAX: 5,
  RATE_LIMIT_WINDOW_SECONDS: 600,
  TRUSTED_IP_HEADER: 'x-real-ip',
  PROXY_TRUST_CONFIRMED: 'true',
  PRIVACY_NOTICE_VERSION: 'test-v1',
};
export function payload(category: Category = 'fleet') {
  return {
    submissionId: randomUUID(),
    name: '  Adé Test  ',
    email: 'synthetic@example.invalid',
    category,
    message: 'Synthetic project enquiry for isolated automated tests.',
    details: {},
    privacyAcknowledged: true,
    sourcePath: '/contact',
    website: '',
  };
}
export function request(body: unknown, headers: Record<string, string> = {}) {
  return new Request(`${config.SITE_URL}/api/enquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: config.SITE_URL,
      'x-real-ip': '192.0.2.10',
      ...headers,
    },
    body: JSON.stringify(body),
  });
}
