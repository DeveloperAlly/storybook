import type { Story } from '@ladle/react';
import { Field } from './Field';

export const WithHint: Story = () => <Field id="story-email" label="Email" hint="We send a one-time link." type="email" />;
