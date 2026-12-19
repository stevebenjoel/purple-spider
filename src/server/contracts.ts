import type { Enquiry } from '../lib/validation';
export type StoredLead = { reference: string; requestHash: string };
export type LeadData = Record<string, string | number> & StoredLead;
export interface Store {
  get(id: string): Promise<StoredLead | null>;
  create(id: string, data: LeadData): Promise<void>;
  reserve(id: string, expiresAt: string): Promise<boolean>;
}
export type ValidatedEnquiry = Enquiry;
