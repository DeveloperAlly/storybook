import type { Story } from '@ladle/react';
import { Text } from '../Text';
import { Card } from './Card';

export const Tones: Story = () => (
  <>
    <Card>
      <Text>Surface card</Text>
    </Card>
    <Card tone="soft" padding={4}>
      <Text>Soft card</Text>
    </Card>
  </>
);
