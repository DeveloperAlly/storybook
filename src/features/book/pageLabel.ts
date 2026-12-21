/** Human name for a book slot: cover, dedication, end, page-N or page-N-M. */
export const pageName = (slot: string): string => {
  if (slot === 'cover') return 'Cover';
  if (slot === 'dedication') return 'Dedication';
  if (slot === 'end') return 'End page';
  const spread = /^page-(\d+)-(\d+)$/.exec(slot);
  if (spread) return `Pages ${spread[1] ?? ''} to ${spread[2] ?? ''}`;
  const single = /^page-(\d+)$/.exec(slot);
  return single ? `Page ${single[1] ?? ''}` : slot;
};

export const positionLabel = (slot: string, index: number, total: number): string =>
  `${pageName(slot)}, ${index + 1} of ${total}`;
