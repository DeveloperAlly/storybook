import type { ReactNode } from 'react';
import { cx } from '../utils';
import styles from './Heading.module.css';

export interface HeadingProps {
  level: 1 | 2 | 3 | 4;
  size?: 'display' | 'xxl' | 'xl' | 'lg' | 'md';
  id?: string;
  className?: string;
  children: ReactNode;
}

const defaultSize = { 1: 'display', 2: 'xxl', 3: 'lg', 4: 'md' } as const;

export const Heading = ({ level, size, id, className, children }: HeadingProps) => {
  const Tag = `h${level}` as const;
  return (
    <Tag id={id} className={cx(styles.heading, className)} data-size={size ?? defaultSize[level]}>
      {children}
    </Tag>
  );
};
