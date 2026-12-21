import type { ReactNode } from 'react';
import { cx } from '../utils';
import styles from './Card.module.css';

export interface CardProps {
  as?: 'div' | 'section' | 'article' | 'aside' | 'li';
  padding?: 4 | 5 | 6;
  tone?: 'surface' | 'soft';
  className?: string;
  'aria-labelledby'?: string;
  children: ReactNode;
}

export const Card = ({ as: Tag = 'div', padding = 5, tone = 'surface', className, children, ...rest }: CardProps) => (
  <Tag className={cx(styles.card, className)} data-padding={padding} data-tone={tone} {...rest}>
    {children}
  </Tag>
);
