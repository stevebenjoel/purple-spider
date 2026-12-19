# Coolify deployment

This repository implements the website; no infrastructure is provisioned or publicly deployed by the implementation. Use separate staging and production Coolify resources and Appwrite projects. Do not send real enquiries during testing.

## Prepare the backend

1. Use a supported Appwrite Cloud project compatible with `node-appwrite` 33.1.0 (SDK targets server 2.7.x). For self-hosting, verify the actual server release and TablesDB column/row APIs before proceeding. This implementation uses TablesDB only; it does not mix legacy collections or create an independent backend.
2. Follow [Appwrite setup](docs/APPWRITE.md) in a trusted administration environment. Run setup twice, confirm the schema, then revoke the temporary setup key. Use an isolated project for the opt-in live verification script.
3. Create a runtime key with `rows.read` and `rows.write`, scoped to a dedicated project. These scopes necessarily include wider row operations than just creating enquiries. Do not add schema, account, user or storage privileges. Keep staff administration in the restricted Appwrite Console.
4. Confirm the server can reach the Appwrite HTTPS endpoint with a valid certificate. `localhost` in the website container refers to that container, not an independently hosted Appwrite server. Use an address resolvable and reachable from the Coolify network. Never disable TLS validation.

## Create the Coolify application

1. Connect `https://github.com/stevebenjoel/purple-spider` using a GitHub App or deploy key. Select the implementation branch (currently `codex/build-environment`) and the tested commit recorded in Git history. Disable automatic public deployment until the launch checklist is approved.
2. Choose **Dockerfile** build strategy. Base directory: repository root `/`. Dockerfile location: `/Dockerfile` (or `Dockerfile` in versions using a relative path). Build context: root. Exposed internal port: **3000**. No persistent website volume is required.
3. The multi-stage image installs from the lockfile, builds without credentials and copies Next.js standalone output, static assets and public files. It runs as UID/GID 1001, listens on `0.0.0.0:3000` and contains only traced runtime dependencies. Do not configure build arguments containing secrets.
4. Add runtime environment variables from `.env.example`. Set `SITE_URL` to the exact external origin, without a path. Keep `INDEXING_ENABLED=false` in staging. The public pages render even when Appwrite is absent; submissions return HTTP 503 rather than simulated success.
5. Set Coolify health checks to HTTP GET `/api/health`, internal port 3000, expected status 200. The image also defines a health check using Node's built-in `fetch`. Health is liveness only; run the private readiness check separately.

## Proxy and abuse prevention — required before enabling forms

The application does not trust `X-Forwarded-For`. It accepts one syntactically valid IP from `X-Real-IP`, **only after** the operator sets `PROXY_TRUST_CONFIRMED=true` and `TRUSTED_IP_HEADER=x-real-ip`.

Configure the immediate reverse proxy to **overwrite** that header from its trusted client connection, never forward a browser-supplied value. If using another CDN/proxy, configure its verified address ranges at the immediate proxy first. Block direct internet access to port 3000. Do not simply enable the flag on an unverified default Coolify/Traefik configuration. If the deployed proxy cannot supply a trustworthy header, keep submissions unavailable until an operator configures it. From an external test client, submit different spoofed `X-Real-IP` values and confirm the proxy replaces them; verify multiple web replicas still share one limit. Treat this infrastructure test as a launch blocker.

The shared limiter reserves unique Appwrite rows for a maximum of five valid attempts per connection per ten-minute fixed window by default. Concurrent containers compete for the same atomic row IDs. The boundary may allow twice that allowance over adjacent windows. Configure limits for shared-office networks. Keys are window-specific HMAC pseudonyms; no raw IP is persisted. Requests fail closed if Appwrite is unavailable. Schedule `npm run appwrite:cleanup` every 15 minutes from a trusted job runner using the source checkout and runtime key. Records expire after at most two windows; cleanup removes expired limiter rows only. Alert on cleanup failures. Invalid bodies are rejected before database work; also apply proxy body-size (16 KiB), request-timeout and volumetric protections.

## Domain and launch

When authorised, assign the exact domain to the Coolify resource. Add the A/AAAA or CNAME records indicated by your Coolify/server configuration, wait for DNS resolution, enable HTTPS and verify the certificate. Set `SITE_URL` accordingly and restart the container; no rebuild is needed for runtime configuration. Only enable indexing on the production resource after editorial, privacy and security approval. Check canonical and social-preview URLs after the change. The server SDK does not require visitor Appwrite accounts or browser platform permissions.

Smoke checks:

```sh
curl --fail https://YOUR-DOMAIN/api/health
curl -I https://YOUR-DOMAIN/
curl --fail https://YOUR-DOMAIN/robots.txt
curl --fail https://YOUR-DOMAIN/sitemap.xml
```

Use your actual domain; never paste credentials into shell history. Confirm all 12 pages, the 404 page, both primary journeys, privacy notice, the PNG social image and secure response headers. In staging only, submit synthetic fleet and estate enquiries and verify separate private rows. Test errors and a retry under an interrupted connection. Check logs contain no request bodies, email addresses, tokens or IP-enriched application messages. Application code deliberately avoids enquiry logging; configure proxy/provider log minimisation separately.

## Operations, backups and rollback

- Assign an owner for Appwrite database backups, encrypted backup storage, retention and restore exercises. The stateless website image is not a database backup. Confirm Appwrite Cloud plan capabilities or self-hosted backup jobs.
- Pin releases to tested Git commits/image digests in Coolify. Keep the previous working image. Roll back the web image if a new release fails; do not delete or downgrade database data.
- Use additive, backwards-compatible migrations first. The setup script preserves rows, waits for columns/indexes, and stops on incompatible schema or unsafe permissions. For changes to required columns or semantics, create an explicit reviewed migration and test both old and new application versions before rollout.
- Rotate runtime keys by creating a replacement with the same minimum scopes, updating the runtime secret and restarting, testing staging then production, and revoking the old key. Rotate the rate-limit secret carefully: it also protects idempotency request hashes. Existing retry IDs no longer compare after rotation; explain this transition operationally and avoid rotating during a release or active retry incident. Use a planned maintenance window for that secret.
- Keep setup and isolated-test credentials out of Coolify. Do not ship `.env.local`, staff notes or test reports as public assets. Notifications and analytics are absent; no email or WhatsApp sends occur.

References: [Coolify Dockerfiles](https://coolify.io/docs/applications/builds/dockerfile), [Next.js self-hosting](https://nextjs.org/docs/app/guides/self-hosting), [Appwrite permissions](https://appwrite.io/docs/products/databases/tablesdb/permissions).
