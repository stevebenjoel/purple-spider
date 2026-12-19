# Purple Spider

Website starter: React, TypeScript and Vite, with the Appwrite browser SDK and a Coolify-compatible production Docker image. Website design and product features are intentionally deferred until the first brief.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. No backend credentials are needed for the placeholder page.

```sh
npm run check
npm run preview
```

`check` checks TypeScript and produces the production build. `preview` serves that build locally; it is not the production server.

## Appwrite connection (deferred)

The SDK is prepared in `src/lib/appwrite.ts`. Call `getAppwrite()` from a feature that needs account, tables or storage access. It gives a clear error until configured and makes no connection on startup.

When ready, choose an Appwrite Cloud or self-hosted project and copy `.env.example` to `.env.local`. Set the project's API endpoint (including `/v1`) and project ID. Register `localhost` as a web platform for development and the final website hostname for production. Restart Vite after editing local environment values.

All `VITE_` values are public. Never put Appwrite API keys in them. Any future privileged operations must run in an Appwrite Function or a separate server environment. Tables, buckets, permissions, authentication flows and business logic will be defined from the website requirements.

## Coolify deployment (deferred)

1. Connect `https://github.com/stevebenjoel/purple-spider` to your Coolify instance and select the branch containing this starter.
2. Choose the Dockerfile build strategy, repository root as the base directory, and `Dockerfile` as the Dockerfile path.
3. Set the exposed internal port to `8080`. The image runs Nginx as a non-root user and serves client-side routes through `index.html`.
4. Configure the two public Appwrite values as build variables matching the Dockerfile arguments. They are embedded at build time: changing runtime variables alone will not update the website; rebuild it.
5. Use `GET /health` on port `8080` for the health check. This checks the web server, not Appwrite connectivity.
6. At launch, connect the final domain in Coolify, apply its DNS instructions, verify HTTPS, and register the hostname in Appwrite. Remove the starter's `noindex` meta tag when public indexing is wanted.

No server, hosting account, Appwrite project, DNS record or live deployment is provisioned by these files. Those account-specific details are deferred to domain setup. Appwrite can be hosted independently; this Dockerfile hosts the frontend only.

Optional production-container verification on a machine with Docker:

```sh
docker build -t purple-spider .
docker run --rm -p 8080:8080 purple-spider
```

GitHub Actions checks the build, container health and SPA routing on pushes and pull requests.

References: [Appwrite web setup](https://appwrite.io/docs/quick-starts/web), [Coolify Dockerfile deployment](https://coolify.io/docs/applications/builds/dockerfile).
