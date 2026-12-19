import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
const forbidden = [
  'APPWRITE_API_KEY',
  'APPWRITE_SETUP_API_KEY',
  'RATE_LIMIT_SECRET',
  'private-backend-error',
  'LAUNCH-CHECKLIST',
  'node-appwrite',
];
async function check(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await check(file);
    else if (/\.(js|json|html|map)$/.test(file)) {
      const text = await readFile(file, 'utf8');
      if (forbidden.some((token) => text.includes(token)))
        throw new Error(
          `Private server material detected in browser output: ${file}`,
        );
    }
  }
}
await check('.next/static');
console.log(
  'Browser output contains no server configuration identifiers, SDK or private test/launch material.',
);
