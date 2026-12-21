import { useAppTheme } from '../../../theme';
import { Toggle } from '../../primitives';

export interface AppThemeToggleProps {
  label: string;
  onThemeId: string;
  offThemeId: string;
}

/** Switches the app shell between two app themes. Book themes are separate. */
export const AppThemeToggle = ({ label, onThemeId, offThemeId }: AppThemeToggleProps) => {
  const { theme, setThemeId } = useAppTheme();
  return (
    <Toggle
      label={label}
      checked={theme.id === onThemeId}
      onChange={(checked) => {
        setThemeId(checked ? onThemeId : offThemeId);
      }}
    />
  );
};
