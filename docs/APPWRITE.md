# Appwrite administration (private operational documentation)

## Compatibility and access model

Installed SDK: `node-appwrite` 33.1.0. Its package README targets Appwrite Cloud server 2.7.x. No server credentials or endpoint were supplied, so the actual deployment version is unverified. This adapter uses TablesDB rows, string/enum/integer/datetime columns, indexes and caller-selected row IDs. For an older self-hosted server, select a compatible SDK and test its TablesDB APIs in isolation before launch; do not mix collections/documents into this schema.

Visitors never authenticate to Appwrite. Table permissions are empty and row security is enabled. Every inserted row has empty permissions. Ordinary authenticated accounts gain no access. Staff use Appwrite Console project/organisation membership, not public website accounts. Restrict membership to named authorised staff, require MFA and review access regularly. Appwrite owners/admins and members with database management access can see enquiries; do not invite users merely to enable submissions.

Runtime API key: `rows.read`, `rows.write`. Appwrite scopes apply at project level and include read/update/delete beyond the exact endpoint's needs; use a dedicated project and protect the key. No public read-back route exists. The server only returns a random reference and safe errors.

## Provisioning

Use Node 24 on a trusted workstation. Set the endpoint, project, database, enquiries table and limiter table IDs as environment variables. Pick stable identifiers up to 36 characters, using letters, numbers, periods, underscores or hyphens, beginning with a letter or number. Use `.env.local` only on that trusted workstation and never commit it.

Set **APPWRITE_SETUP_API_KEY** separately for this one-off task. Provisioning requires `databases.read`, `databases.write`, `tables.read`, `tables.write`, `columns.read`, `columns.write`, `indexes.read`, `indexes.write`. Verify those names in your server's console. The isolated verification additionally requires `rows.read` and `rows.write`. Do not deploy the setup key. No runtime key is needed merely to create the schema.

```sh
npm ci
npm run appwrite:setup
npm run appwrite:setup
```

The scripts load `.env.local` if present. Run sequentially, not concurrently. They create missing resources, wait up to 90 seconds per column/index, validate existing definitions and preserve rows. They refuse incompatible types, sizes, defaults, enum values, required columns, indexes or unsafe table permissions. There is no destructive reset command. Review a reported incompatibility before writing an additive migration. After successful verification revoke the setup key and remove it from local environment files.

## Manual alternative

Create a database in Appwrite Console. Create two tables using the configured IDs. Enable row security and leave all table permissions empty on both. Do not grant `any`, `users`, `guests` or application-team row access.

Use `src/server/schema.ts` as the exact source of truth. Enquiry columns:

| Column                  | Type / size                                                                                           | Required |
| ----------------------- | ----------------------------------------------------------------------------------------------------- | -------- |
| reference               | string 32, unique index                                                                               | yes      |
| requestHash             | string 64                                                                                             | yes      |
| category                | enum: fleet, estate, energy-partner, aviation, paddy, rice-buyer, institutional, partnership, general | yes      |
| status                  | enum: new, reviewing, contacted, qualified, closed, spam                                              | yes      |
| sourcePath              | string 80                                                                                             | yes      |
| sector                  | string 40                                                                                             | no       |
| name / email            | string 120 / 254                                                                                      | yes      |
| phone / organisation    | string 50 / 160                                                                                       | no       |
| city / country          | string 120 / 120                                                                                      | no       |
| message / detailsJson   | string 4000 / 6000                                                                                    | yes      |
| privacyVersion          | string 40                                                                                             | yes      |
| acknowledgedAt          | datetime                                                                                              | yes      |
| fleetSize / estateUnits | integer, min 1, max 10000000                                                                          | no       |
| location                | string 400                                                                                            | no       |

No column is an array and no custom default is set. System `$id`, `$createdAt`, `$updatedAt` are supplied by Appwrite; the application uses a random UUID as `$id`, giving atomic uniqueness on retries. Request hashes confirm retries contain exactly the same validated submission. `reference` is an independently random, non-sequential `PS-` identifier; its index enforces uniqueness. Payloads contain no public status/timestamp/permission controls.

Create the indexes named in `enquiryIndexes`: unique reference, category, status, combined category/status, combined category/creation time, fleet size, estate units and location. Appwrite supplies the system creation-time index; do not recreate it. Wait until all columns and indexes are available. On the limiter table create one required datetime column `expiresAt` and a key index `expiry` on it. Limiter row IDs hold short-lived pseudonyms and contain no raw IP addresses.

## Isolated live verification

Never point this command at production. It creates synthetic records and deletes only records it creates. Provision an explicitly separate test project. Set `APPWRITE_ISOLATED_TEST_PROJECT_ID` to exactly that project's ID, `ALLOW_ISOLATED_APPWRITE_TESTS=true`, and `APPWRITE_TEST_USER_JWT` to a temporary ordinary test user's JWT. These are test-process variables only, not website runtime settings. Supply the setup key with schema and row scopes. Run:

```sh
npm run appwrite:verify
```

Supply the isolated runtime settings from `.env.example` as well. This checks setup twice, the actual submission service and runtime adapter for fleet/estate records and retries, empty row permissions, and anonymous/authenticated read/list/create/update/delete denial. It validates the ordinary user's JWT first, so an expired token cannot produce a false permission pass. Separately exercise the deployed staging HTTP endpoint through its trusted proxy; verify that successful storage, retry IDs, throttling and failure responses match the isolated service tests. No real email, WhatsApp or payment is sent by any test. Live verification has not been run without supplied isolated credentials.

References: [SDK](https://github.com/appwrite/sdk-for-node), [TablesDB API](https://appwrite.io/docs/references/cloud/server-nodejs/tablesDB), [key scopes](https://appwrite.io/docs/partners/project/api-keys).
