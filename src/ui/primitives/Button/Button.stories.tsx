import type { Story } from '@ladle/react';
import { Stack } from '../Stack';
import { Button } from './Button';

export const Variants: Story = () => (
  <Stack direction="row" gap={3} wrap>
    <Button>Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="ghost">Ghost</Button>
    <Button size="sm">Small</Button>
    <Button disabled>Disabled</Button>
    <Button href="#top">Link</Button>
  </Stack>
);
