import { Account, Client, TablesDB, Query } from 'node-appwrite';
import { randomUUID } from 'node:crypto';
import { adminTables, ids, requireEnv, reportFailure } from './client';
import { provision } from '../src/server/schema';
import { readConfig } from '../src/server/config';
import { handleEnquiry } from '../src/server/enquiries';
import { appwriteStore } from '../src/server/appwrite-store';
// Explicit opt-in and distinct project ID guard against production use.
try {
  const project = requireEnv('APPWRITE_PROJECT_ID');
  if (
    process.env.APPWRITE_ISOLATED_TEST_PROJECT_ID !== project ||
    process.env.ALLOW_ISOLATED_APPWRITE_TESTS !== 'true'
  )
    throw new Error('Isolated test project confirmation is required.');
  const tables = adminTables('APPWRITE_SETUP_API_KEY');
  const config = readConfig();
  if (!config)
    throw new Error(
      'Configure the isolated runtime settings before verification.',
    );
  const names = ids();
  await provision(tables, names);
  await provision(tables, names);
  const base = { databaseId: names.databaseId, tableId: names.enquiries };
  const anon = new TablesDB(
    new Client()
      .setEndpoint(requireEnv('APPWRITE_ENDPOINT'))
      .setProject(project),
  );
  const ordinaryClient = new Client()
    .setEndpoint(requireEnv('APPWRITE_ENDPOINT'))
    .setProject(project)
    .setJWT(requireEnv('APPWRITE_TEST_USER_JWT'));
  await new Account(ordinaryClient).get();
  const ordinary = new TablesDB(ordinaryClient);
  const created: string[] = [];
  try {
    for (const category of ['fleet', 'estate']) {
      const rowId = randomUUID();
      const payload = {
        submissionId: rowId,
        category,
        sourcePath: '/contact',
        name: 'Synthetic Test',
        email: 'synthetic@example.invalid',
        message: 'Isolated verification only; never a real enquiry.',
        details: {},
        privacyAcknowledged: true,
        website: '',
      };
      created.push(rowId);
      const request = () =>
        new Request(`${config.SITE_URL}/api/enquiries`, {
          method: 'POST',
          headers: {
            Origin: new URL(config.SITE_URL).origin,
            'Content-Type': 'application/json',
            'x-real-ip': '192.0.2.123',
          },
          body: JSON.stringify(payload),
        });
      const response = await handleEnquiry(request(), config, () =>
        appwriteStore(config),
      );
      if (response.status !== 201)
        throw new Error('Durable submission failed.');
      const { reference } = await response.json();
      const retry = await handleEnquiry(request(), config, () =>
        appwriteStore(config),
      );
      if (retry.status !== 200 || (await retry.json()).reference !== reference)
        throw new Error('Retry verification failed.');
      const saved = await tables.getRow({ ...base, rowId });
      if (saved.category !== category || saved.$permissions.length)
        throw new Error('Private storage check failed');
      for (const client of [anon, ordinary]) {
        for (const action of [
          () => client.getRow({ ...base, rowId }),
          () =>
            client.listRows({
              ...base,
              queries: [Query.equal('reference', reference)],
            }),
          () =>
            client.createRow({
              ...base,
              rowId: randomUUID(),
              data: {
                reference: `PS-${randomUUID().replaceAll('-', '').slice(0, 24).toUpperCase()}`,
                requestHash: 'synthetic',
                category,
                status: 'new',
                sourcePath: '/contact',
                name: 'Synthetic Test',
                email: 'synthetic@example.invalid',
                message: 'Synthetic permission check only.',
                detailsJson: '{}',
                privacyVersion: 'test',
                acknowledgedAt: new Date().toISOString(),
              },
              permissions: [],
            }),
          () =>
            client.updateRow({ ...base, rowId, data: { status: 'closed' } }),
          () => client.deleteRow({ ...base, rowId }),
        ]) {
          let denied = false;
          try {
            const result = await action();
            if (
              result &&
              'rows' in result &&
              Array.isArray(result.rows) &&
              result.rows.length === 0
            )
              denied = true;
            else if (result && '$id' in result && result.$id !== rowId)
              created.push(String(result.$id));
          } catch (e) {
            denied = [401, 403, 404].includes((e as { code: number }).code);
          }
          if (!denied) throw new Error('Ordinary client access was not denied');
        }
      }
    }
    console.log(
      'Setup twice, durable fleet/estate submissions and retries, private rows and anonymous/authenticated denials passed.',
    );
  } finally {
    for (const rowId of created) {
      try {
        await tables.deleteRow({ ...base, rowId });
      } catch (e) {
        if ((e as { code: number }).code !== 404) throw e;
      }
    }
  }
} catch (e) {
  reportFailure(e);
}
