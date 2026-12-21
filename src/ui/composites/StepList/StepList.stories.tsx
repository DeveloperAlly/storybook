import type { Story } from '@ladle/react';
import { StepList } from './StepList';

export const FourSteps: Story = () => (
  <StepList
    steps={[
      { title: 'Characters', body: 'Photos become a character sheet.' },
      { title: 'Moments', body: 'One line per page.' },
      { title: 'Style', body: 'Pick a look.' },
      { title: 'Share', body: 'Private link.' },
    ]}
  />
);
