import { provision } from '../src/server/schema';
import { adminTables, ids, reportFailure } from './client';
try {
  await provision(adminTables('APPWRITE_SETUP_API_KEY'), ids());
  console.log(
    'Schema is ready. Existing rows preserved. Revoke the setup key after verification.',
  );
} catch (e) {
  if (
    e instanceof Error &&
    /^(Unsafe|Unexpected|Incompatible|Schema)/.test(e.message)
  ) {
    console.error(e.message);
    process.exitCode = 1;
  } else reportFailure(e);
}
