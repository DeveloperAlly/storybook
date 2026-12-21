import type { ReactNode } from 'react';
import { cx } from '../utils';
import styles from './Text.module.css';

export interface TextProps {
  as?: 'p' | 'span' | 'small' | 'strong' | 'div';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'default' | 'muted' | 'accent';
  weight?: 'regular' | 'medium' | 'bold';
  className?: string;
  id?: string;
  children: ReactNode;
}

export const Text = ({ as: Tag = 'p', size = 'md', tone = 'default', weight = 'regular', className, id, children }: TextProps) => (
  <Tag id={id} className={cx(styles.text, className)} data-size={size} data-tone={tone} data-weight={weight}>
    {children}
  </Tag>
);
