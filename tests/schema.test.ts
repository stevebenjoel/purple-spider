import { describe, it, expect, vi } from 'vitest';
import type { TablesDB } from 'node-appwrite';
import { provision } from '../src/server/schema';
function fakeSchema() {
  const db = new Set<string>();
  const tables = new Map<
    string,
    {
      rowSecurity: boolean;
      $permissions: string[];
      columns: { key: string; required: boolean }[];
    }
  >();
  const cols = new Map<string, Record<string, unknown>>();
  const indexes = new Map<string, Record<string, unknown>>();
  const missing = () => {
    throw { code: 404 };
  };
  const key = (p: { tableId: string; key: string }) => `${p.tableId}/${p.key}`;
  const createCol = (kind: string) =>
    vi.fn(
      async (p: {
        tableId: string;
        key: string;
        required: boolean;
        size?: number;
        elements?: string[];
      }) => {
        const col = {
          ...p,
          type: kind === 'enum' || kind === 'datetime' ? 'string' : kind,
          ...(kind === 'enum' || kind === 'datetime' ? { format: kind } : {}),
          status: 'available',
        };
        cols.set(key(p), col);
        tables
          .get(p.tableId)!
          .columns.push({ key: p.key, required: p.required });
        return col;
      },
    );
  const api = {
    get: vi.fn(async (p: { databaseId: string }) =>
      db.has(p.databaseId) ? {} : missing(),
    ),
    create: vi.fn(async (p: { databaseId: string }) => {
      db.add(p.databaseId);
      return {};
    }),
    getTable: vi.fn(
      async (p: { tableId: string }) => tables.get(p.tableId) ?? missing(),
    ),
    createTable: vi.fn(
      async (p: {
        tableId: string;
        rowSecurity: boolean;
        permissions: string[];
      }) => {
        const table = {
          rowSecurity: p.rowSecurity,
          $permissions: p.permissions,
          columns: [],
        };
        tables.set(p.tableId, table);
        return table;
      },
    ),
    getColumn: vi.fn(
      async (p: { tableId: string; key: string }) =>
        cols.get(key(p)) ?? missing(),
    ),
    createStringColumn: createCol('string'),
    createEnumColumn: createCol('enum'),
    createIntegerColumn: createCol('integer'),
    createDatetimeColumn: createCol('datetime'),
    getIndex: vi.fn(
      async (p: { tableId: string; key: string }) =>
        indexes.get(key(p)) ?? missing(),
    ),
    createIndex: vi.fn(async (p: { tableId: string; key: string }) => {
      indexes.set(key(p), { ...p, status: 'available' });
      return {};
    }),
  };
  return { api, tables, cols, sdk: api as unknown as TablesDB };
}
const ids = { databaseId: 'isolated', enquiries: 'leads', limiter: 'limits' };
describe('non-destructive schema provisioning', () => {
  it('is idempotent across two complete runs', async () => {
    const f = fakeSchema();
    await provision(f.sdk, ids);
    const count = f.cols.size;
    await provision(f.sdk, ids);
    expect(f.api.create).toHaveBeenCalledTimes(1);
    expect(f.api.createTable).toHaveBeenCalledTimes(2);
    expect(f.cols.size).toBe(count);
    expect(f.tables.get('leads')?.$permissions).toEqual([]);
    expect(f.tables.get('leads')?.rowSecurity).toBe(true);
  });
  it('stops on incompatible definitions rather than deleting data', async () => {
    const f = fakeSchema();
    await provision(f.sdk, ids);
    f.cols.get('leads/name')!.size = 2;
    await expect(provision(f.sdk, ids)).rejects.toThrow('Incompatible column');
  });
  it('refuses existing public permissions', async () => {
    const f = fakeSchema();
    await provision(f.sdk, ids);
    f.tables.get('leads')!.$permissions = ['read("any")'];
    await expect(provision(f.sdk, ids)).rejects.toThrow('Unsafe permissions');
  });
  it('refuses unexpected required columns', async () => {
    const f = fakeSchema();
    await provision(f.sdk, ids);
    f.tables.get('leads')!.columns.push({ key: 'unknown', required: true });
    await expect(provision(f.sdk, ids)).rejects.toThrow('Unexpected required');
  });
});
