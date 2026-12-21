import type { Story } from '@ladle/react';
import { Text } from './Text';

export const Sizes: Story = () => (
  <>
    <Text size="lg">Large lead text</Text>
    <Text>Body text</Text>
    <Text size="sm" tone="muted">
      Small muted text
    </Text>
    <Text size="xs" tone="accent" weight="bold">
      Extra small accent
    </Text>
  </>
);
