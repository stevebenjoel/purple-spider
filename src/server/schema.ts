import { TablesDB, TablesDBIndexType } from 'node-appwrite';
import { categories } from '../lib/content';
export type Column = {
  key: string;
  kind: 'string' | 'enum' | 'integer' | 'datetime';
  required: boolean;
  size?: number;
  elements?: string[];
};
const str = (key: string, size: number, required = true): Column => ({
  key,
  kind: 'string',
  size,
  required,
});
export const enquiryColumns: Column[] = [
  str('reference', 32),
  str('requestHash', 64),
  { key: 'category', kind: 'enum', required: true, elements: [...categories] },
  {
    key: 'status',
    kind: 'enum',
    required: true,
    elements: ['new', 'reviewing', 'contacted', 'qualified', 'closed', 'spam'],
  },
  str('sourcePath', 80),
  str('sector', 40, false),
  str('name', 120),
  str('email', 254),
  str('phone', 50, false),
  str('organisation', 160, false),
  str('city', 120, false),
  str('country', 120, false),
  str('message', 4000),
  str('detailsJson', 6000),
  str('privacyVersion', 40),
  { key: 'acknowledgedAt', kind: 'datetime', required: true },
  { key: 'fleetSize', kind: 'integer', required: false },
  { key: 'estateUnits', kind: 'integer', required: false },
  str('location', 400, false),
];
export const enquiryIndexes = [
  {
    key: 'reference_unique',
    type: TablesDBIndexType.Unique,
    columns: ['reference'],
  },
  { key: 'category', type: TablesDBIndexType.Key, columns: ['category'] },
  { key: 'status', type: TablesDBIndexType.Key, columns: ['status'] },
  {
    key: 'category_status',
    type: TablesDBIndexType.Key,
    columns: ['category', 'status'],
  },
  {
    key: 'category_created',
    type: TablesDBIndexType.Key,
    columns: ['category', '$createdAt'],
  },
  {
    key: 'category_status_created',
    type: TablesDBIndexType.Key,
    columns: ['category', 'status', '$createdAt'],
  },
  { key: 'fleet_size', type: TablesDBIndexType.Key, columns: ['fleetSize'] },
  {
    key: 'estate_units',
    type: TablesDBIndexType.Key,
    columns: ['estateUnits'],
  },
  { key: 'location', type: TablesDBIndexType.Key, columns: ['location'] },
];
type IDs = { databaseId: string; enquiries: string; limiter: string };
const isMissing = (e: unknown) => (e as { code?: number })?.code === 404;
async function poll<T extends { status: string }>(
  read: () => Promise<T>,
  label: string,
): Promise<T> {
  for (let i = 0; i < 90; i++) {
    const item = await read();
    if (item.status === 'available') return item;
    if (['failed', 'stuck', 'deleting'].includes(item.status))
      throw new Error(`Schema item unavailable: ${label}`);
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error(`Schema timeout: ${label}`);
}
export async function provision(tables: TablesDB, ids: IDs) {
  try {
    await tables.get({ databaseId: ids.databaseId });
  } catch (e) {
    if (!isMissing(e)) throw e;
    await tables.create({
      databaseId: ids.databaseId,
      name: 'Purple Spider enquiries',
    });
  }
  for (const [tableId, name, columns, indexes] of [
    [ids.enquiries, 'Enquiries', enquiryColumns, enquiryIndexes],
    [
      ids.limiter,
      'Submission rate limits',
      [{ key: 'expiresAt', kind: 'datetime', required: true }],
      [{ key: 'expiry', type: TablesDBIndexType.Key, columns: ['expiresAt'] }],
    ],
  ] as [string, string, Column[], typeof enquiryIndexes][]) {
    const base = { databaseId: ids.databaseId, tableId };
    let table;
    try {
      table = await tables.getTable(base);
    } catch (e) {
      if (!isMissing(e)) throw e;
      table = await tables.createTable({
        ...base,
        name,
        permissions: [],
        rowSecurity: true,
      });
    }
    if (table.$permissions.length || !table.rowSecurity)
      throw new Error(
        `Unsafe permissions on ${tableId}; review manually. No changes made to permissions.`,
      );
    for (const col of table.columns ?? [])
      if (col.required && !columns.some((c) => c.key === col.key))
        throw new Error(`Unexpected required column: ${tableId}/${col.key}`);
    for (const c of columns) {
      const params = { ...base, key: c.key, required: c.required };
      try {
        await tables.getColumn({ ...base, key: c.key });
      } catch (e) {
        if (!isMissing(e)) throw e;
        if (c.kind === 'string')
          await tables.createStringColumn({ ...params, size: c.size! });
        if (c.kind === 'enum')
          await tables.createEnumColumn({ ...params, elements: c.elements! });
        if (c.kind === 'integer')
          await tables.createIntegerColumn({
            ...params,
            min: 1,
            max: 10000000,
          });
        if (c.kind === 'datetime') await tables.createDatetimeColumn(params);
      }
      const existing = await poll(
        () => tables.getColumn({ ...base, key: c.key }),
        c.key,
      );
      const sameType =
        c.kind === 'enum'
          ? 'elements' in existing &&
            JSON.stringify(existing.elements) === JSON.stringify(c.elements)
          : c.kind === 'datetime'
            ? 'format' in existing && existing.format === 'datetime'
            : existing.type === c.kind;
      if (
        !sameType ||
        existing.required !== c.required ||
        existing.array ||
        ('default' in existing && existing.default != null) ||
        (c.kind === 'string' &&
          (!('size' in existing) || existing.size !== c.size)) ||
        (c.kind === 'integer' &&
          (!('min' in existing) ||
            Number(existing.min) !== 1 ||
            !('max' in existing) ||
            Number(existing.max) !== 10000000))
      )
        throw new Error(
          `Incompatible column ${tableId}/${c.key}. No data deleted; write a reviewed additive migration.`,
        );
    }
    for (const index of indexes) {
      try {
        await tables.getIndex({ ...base, key: index.key });
      } catch (e) {
        if (!isMissing(e)) throw e;
        await tables.createIndex({ ...base, ...index });
      }
      const existing = await poll(
        () => tables.getIndex({ ...base, key: index.key }),
        index.key,
      );
      if (
        existing.type !== index.type ||
        JSON.stringify(existing.columns) !== JSON.stringify(index.columns)
      )
        throw new Error(`Incompatible index ${tableId}/${index.key}`);
    }
  }
}
