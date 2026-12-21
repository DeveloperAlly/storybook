import type { Story } from '@ladle/react';
import { useState } from 'react';
import { Toggle } from './Toggle';

export const OnOff: Story = () => {
  const [checked, setChecked] = useState(false);
  return <Toggle label="Dark mode" checked={checked} onChange={setChecked} />;
};
