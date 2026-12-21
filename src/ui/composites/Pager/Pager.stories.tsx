import type { Story } from '@ladle/react';
import { useState } from 'react';
import { Pager } from './Pager';

export const Default: Story = () => {
  const [page, setPage] = useState(1);
  return (
    <Pager
      label={`Page ${page} of 7`}
      canPrev={page > 1}
      canNext={page < 7}
      onPrev={() => {
        setPage(page - 1);
      }}
      onNext={() => {
        setPage(page + 1);
      }}
    />
  );
};
