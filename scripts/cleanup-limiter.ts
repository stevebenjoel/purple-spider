import { Query } from 'node-appwrite';
import { adminTables, ids, reportFailure } from './client';
try {
  const tables = adminTables('APPWRITE_API_KEY');
  const config = ids();
  const base = { databaseId: config.databaseId, tableId: config.limiter };
  let count = 0;
  while (true) {
    const rows = await tables.listRows({
      ...base,
      queries: [
        Query.lessThan('expiresAt', new Date().toISOString()),
        Query.limit(100),
      ],
    });
    if (!rows.rows.length) break;
    for (const row of rows.rows) {
      await tables.deleteRow({ ...base, rowId: row.$id });
      count++;
    }
  }
  console.log(
    `Removed ${count} expired rate-limit records. No enquiries changed.`,
  );
} catch (e) {
  reportFailure(e);
}
