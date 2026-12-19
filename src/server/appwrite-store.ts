import 'server-only';
import { Client, TablesDB } from 'node-appwrite';
import type { Config } from './config';
import type { Store, LeadData, StoredLead } from './contracts';
const code = (error: unknown) => (error as { code?: number })?.code;
export function appwriteStore(config: Config): Store {
  const tables = new TablesDB(
    new Client()
      .setEndpoint(config.APPWRITE_ENDPOINT)
      .setProject(config.APPWRITE_PROJECT_ID)
      .setKey(config.APPWRITE_API_KEY),
  );
  const base = { databaseId: config.APPWRITE_DATABASE_ID };
  return {
    async get(id) {
      try {
        const row = await tables.getRow({
          ...base,
          tableId: config.APPWRITE_ENQUIRIES_TABLE_ID,
          rowId: id,
        });
        return {
          reference: String(row.reference),
          requestHash: String(row.requestHash),
        } as StoredLead;
      } catch (e) {
        if (code(e) === 404) return null;
        throw e;
      }
    },
    async create(id: string, data: LeadData) {
      await tables.createRow({
        ...base,
        tableId: config.APPWRITE_ENQUIRIES_TABLE_ID,
        rowId: id,
        data,
        permissions: [],
      });
    },
    async reserve(id, expiresAt) {
      try {
        await tables.createRow({
          ...base,
          tableId: config.APPWRITE_LIMITER_TABLE_ID,
          rowId: id,
          data: { expiresAt },
          permissions: [],
        });
        return true;
      } catch (e) {
        if (code(e) === 409) return false;
        throw e;
      }
    },
  };
}
