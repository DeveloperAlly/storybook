import { themes } from '../fixtures/themes';
import { route } from '../router';

export const registryRoutes = [route('get', '/themes', () => ({ status: 200, body: { items: themes } }))];
