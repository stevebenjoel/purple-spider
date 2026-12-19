import { cp } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
// Match the Docker layout when previewing standalone output locally.
await cp('public', '.next/standalone/public', { recursive: true });
await cp('.next/static', '.next/standalone/.next/static', { recursive: true });
process.env.HOSTNAME = '0.0.0.0';
process.env.PORT ??= '3000';
await import(pathToFileURL(resolve('.next/standalone/server.js')).href);
