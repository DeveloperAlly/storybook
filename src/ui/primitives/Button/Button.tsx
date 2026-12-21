import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  children: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** A button, or a link styled as one when `href` is given. */
export const Button = (props: ButtonProps | LinkProps) => {
  const { variant = 'primary', size = 'md', fullWidth = false, className, children, ...rest } = props;
  const shared = {
    className: cx(styles.button, className),
    'data-variant': variant,
    'data-size': size,
    'data-full-width': fullWidth || undefined,
  };
  if (rest.href !== undefined) {
    return (
      <a {...shared} {...rest}>
        {children}
      </a>
    );
  }
  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button {...shared} type={type} {...buttonRest}>
      {children}
    </button>
  );
};
