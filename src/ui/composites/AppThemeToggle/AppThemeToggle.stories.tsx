import type { Story } from '@ladle/react';
import { AppThemeToggle } from './AppThemeToggle';

export const Default: Story = () => <AppThemeToggle label="Dark mode" onThemeId="app-dark" offThemeId="app-light" />;
