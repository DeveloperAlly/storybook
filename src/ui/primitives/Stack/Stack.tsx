import type { ReactNode } from 'react';
import { cx } from '../utils';
import styles from './Stack.module.css';

type Space = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface StackProps {
  as?: 'div' | 'section' | 'header' | 'footer' | 'nav' | 'main' | 'ul' | 'ol' | 'li' | 'form';
  direction?: 'column' | 'row';
  gap?: Space;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between';
  wrap?: boolean;
  className?: string;
  id?: string;
  'aria-labelledby'?: string;
  'aria-label'?: string;
  children: ReactNode;
}

/** Flex layout with token spacing. The only layout primitive; components compose it instead of writing flex CSS. */
export const Stack = ({
  as: Tag = 'div',
  direction = 'column',
  gap = 4,
  align = 'stretch',
  justify = 'start',
  wrap = false,
  className,
  children,
  ...rest
}: StackProps) => (
  <Tag
    className={cx(styles.stack, className)}
    data-direction={direction}
    data-gap={gap}
    data-align={align}
    data-justify={justify}
    data-wrap={wrap || undefined}
    {...rest}
  >
    {children}
  </Tag>
);
