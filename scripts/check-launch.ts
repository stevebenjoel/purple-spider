import { configProblems } from '../src/server/config';
const missing = configProblems();
if (missing.length) {
  console.error(`Launch blocked: configure ${missing.join(', ')}.`);
  process.exitCode = 1;
} else
  console.log(
    'Runtime configuration passes syntax checks. This does not verify credentials, proxy trust, privacy decisions or Appwrite availability. Complete docs/LAUNCH-CHECKLIST.md.',
  );
