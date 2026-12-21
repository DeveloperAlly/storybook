import type { InputHTMLAttributes } from 'react';
import styles from './Field.module.css';
import { FieldShell, hintId } from './FieldShell';

export interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id: string;
  label: string;
  hint?: string;
}

export const Field = ({ id, label, hint, ...input }: FieldProps) => (
  <FieldShell id={id} label={label} hint={hint}>
    <input id={id} className={styles.control} aria-describedby={hintId(id, hint)} {...input} />
  </FieldShell>
);
