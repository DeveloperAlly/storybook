import type { Story } from '@ladle/react';
import { Heading } from './Heading';

export const Levels: Story = () => (
  <>
    <Heading level={1}>Display heading</Heading>
    <Heading level={2}>Section heading</Heading>
    <Heading level={3}>Card heading</Heading>
    <Heading level={4}>Small heading</Heading>
  </>
);
