import type { Schema } from '@/api';

export const me: Schema<'Me'> = {
  id: 'usr_ally',
  email: 'owner@example.com',
  authProvider: 'email',
  trialUsed: false,
  termsAcceptance: null,
  currentTermsVersion: 'terms-2026-12',
  plan: null,
  storageLocation: 'platform',
  spendCapUsd: 20,
};

export const usage: Schema<'Usage'> = { spentUsd: 0, capUsd: 20, billedTo: 'user', connectionId: null };

export const storySummaries: Schema<'StorySummary'>[] = [];
