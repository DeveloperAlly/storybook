import { me, storySummaries, usage } from '../fixtures/account';
import { route } from '../router';

export const accountRoutes = [
  route('get', '/me', () => ({ status: 200, body: me })),
  route('get', '/usage', () => ({ status: 200, body: usage })),
  route('get', '/stories', () => ({ status: 200, body: { items: storySummaries } })),
];
