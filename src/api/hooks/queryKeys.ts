/** Query keys in one place so caches can be invalidated consistently. */
export const queryKeys = {
  book: (slug: string) => ['books', slug] as const,
  themes: () => ['themes'] as const,
};
