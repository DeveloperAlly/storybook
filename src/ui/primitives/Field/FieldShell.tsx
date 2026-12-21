import type { ReactNode } from 'react';
import { Text } from '../Text/Text';
import styles from './Field.module.css';

export interface FieldShellProps {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}

/** Label, control and hint, shared by every form control. */
export const FieldShell = ({ id, label, hint, children }: FieldShellProps) => (
  <div className={styles.field}>
    <label className={styles.label} htmlFor={id}>
      {label}
    </label>
    {children}
    {hint ? (
      <Text as="span" size="xs" tone="muted" id={`${id}-hint`}>
        {hint}
      </Text>
    ) : null}
  </div>
);

export const hintId = (id: string, hint?: string): string | undefined => (hint ? `${id}-hint` : undefined);
