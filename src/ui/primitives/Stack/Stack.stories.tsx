import type { Story } from '@ladle/react';
import { Badge } from '../Badge';
import { Stack } from './Stack';

export const RowAndColumn: Story = () => (
  <Stack gap={5}>
    <Stack direction="row" gap={2}>
      <Badge>one</Badge>
      <Badge>two</Badge>
      <Badge>three</Badge>
    </Stack>
    <Stack gap={1} align="start">
      <Badge tone="accent">stacked</Badge>
      <Badge tone="accent">items</Badge>
    </Stack>
  </Stack>
);
