import fieldStyles from '../Field/Field.module.css';
import { FieldShell, hintId } from '../Field/FieldShell';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  id: string;
  label: string;
  hint?: string;
  value: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const Select = ({ id, label, hint, value, options, onChange, disabled }: SelectProps) => (
  <FieldShell id={id} label={label} hint={hint}>
    <select
      id={id}
      className={fieldStyles.control}
      value={value}
      disabled={disabled}
      aria-describedby={hintId(id, hint)}
      onChange={(event) => {
        onChange(event.target.value);
      }}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </FieldShell>
);
