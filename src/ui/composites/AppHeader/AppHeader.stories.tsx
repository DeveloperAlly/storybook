import type { Story } from '@ladle/react';
import { AppHeader } from './AppHeader';

export const Default: Story = () => (
  <AppHeader brand="Storybook" tagline="tab on onlyfires.fun" links={[{ label: 'How it works', targetId: 'how' }]} />
);
