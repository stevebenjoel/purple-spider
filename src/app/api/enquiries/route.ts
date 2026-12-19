import { readConfig } from '@/server/config';
import { appwriteStore } from '@/server/appwrite-store';
import { handleEnquiry } from '@/server/enquiries';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  const config = readConfig();
  return handleEnquiry(request, config, () => appwriteStore(config!));
}
