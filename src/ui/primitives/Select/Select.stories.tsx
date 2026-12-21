import type { Story } from '@ladle/react';
import { useState } from 'react';
import { Select } from './Select';

export const BookTheme: Story = () => {
  const [value, setValue] = useState('paper');
  return (
    <Select
      id="story-theme"
      label="Book theme"
      value={value}
      onChange={setValue}
      options={[
        { value: 'paper', label: 'Paper' },
        { value: 'night', label: 'Night sky' },
      ]}
    />
  );
};
