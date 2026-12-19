import { Client, TablesDB } from 'node-appwrite';
export function requireEnv(key: string) {
  const value = process.env[key];
  if (!value) throw new Error(`Missing ${key}`);
  return value;
}
export function adminClient(keyName: string) {
  const endpoint = requireEnv('APPWRITE_ENDPOINT');
  if (
    !endpoint.startsWith('https://') ||
    !endpoint.replace(/\/$/, '').endsWith('/v1')
  )
    throw new Error('Use a valid HTTPS Appwrite /v1 endpoint.');
  return new Client()
    .setEndpoint(endpoint)
    .setProject(requireEnv('APPWRITE_PROJECT_ID'))
    .setKey(requireEnv(keyName));
}
export const ids = () => ({
  databaseId: requireEnv('APPWRITE_DATABASE_ID'),
  enquiries: requireEnv('APPWRITE_ENQUIRIES_TABLE_ID'),
  limiter: requireEnv('APPWRITE_LIMITER_TABLE_ID'),
});
export const adminTables = (keyName: string) =>
  new TablesDB(adminClient(keyName));
export function reportFailure(error: unknown) {
  console.error(
    error instanceof Error && error.message.startsWith('Missing ')
      ? error.message
      : 'Operation failed. Check configuration, Appwrite compatibility, permissions and private server logs. No sensitive response is printed.',
  );
  process.exitCode = 1;
}
