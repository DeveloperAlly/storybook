import { accountRoutes } from './handlers/account';
import { bookRoutes } from './handlers/books';
import { registryRoutes } from './handlers/registries';
import type { MockRoute } from './router';

/** Every mocked operation. Operations not listed answer 501 not_mocked. */
export const mockRoutes: readonly MockRoute[] = [...accountRoutes, ...registryRoutes, ...bookRoutes];
