import { Account, Client, Storage, TablesDB } from 'appwrite';

// Lazy initialization keeps the starter usable before a backend is provisioned.
// This module is for the browser: never add an Appwrite API key here.
let services: ReturnType<typeof createServices> | undefined;

function createServices() {
  const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT?.trim();
  const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID?.trim();

  if (!endpoint || !projectId) {
    throw new Error('Set VITE_APPWRITE_ENDPOINT and VITE_APPWRITE_PROJECT_ID before using Appwrite.');
  }

  const url = new URL(endpoint);
  if (!['https:', 'http:'].includes(url.protocol)) {
    throw new Error('Appwrite endpoint must be an HTTP or HTTPS URL.');
  }

  const client = new Client().setEndpoint(endpoint).setProject(projectId);
  return {
    client,
    account: new Account(client),
    tablesDB: new TablesDB(client),
    storage: new Storage(client),
  };
}

export function getAppwrite() {
  return services ??= createServices();
}
