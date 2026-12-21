import type { Story } from '@ladle/react';
import { Badge } from './Badge';

export const Tones: Story = () => (
  <>
    <Badge>Neutral</Badge> <Badge tone="accent">Free trial</Badge>
  </>
);
