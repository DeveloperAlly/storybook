import type { MouseEvent, ReactNode } from 'react';
import { Badge, Stack, Text } from '../../primitives';
import styles from './AppHeader.module.css';

export interface NavLink {
  label: string;
  /** Id of the element on this page to scroll to. Kept out of the URL fragment, which the hash router owns. */
  targetId: string;
}

const scrollToTarget = (targetId: string) => (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();
  const target = document.getElementById(targetId);
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export interface AppHeaderProps {
  brand: string;
  tagline?: string;
  links: readonly NavLink[];
  actions?: ReactNode;
}

export const AppHeader = ({ brand, tagline, links, actions }: AppHeaderProps) => (
  <header className={styles.header}>
    <Stack direction="row" align="center" justify="between" gap={4} wrap className={styles.inner}>
      <Stack direction="row" align="center" gap={3} wrap>
        <Text as="span" size="lg" weight="bold" className={styles.brand}>
          {brand}
        </Text>
        {tagline ? <Badge>{tagline}</Badge> : null}
      </Stack>
      <Stack as="nav" direction="row" align="center" gap={4} wrap aria-label="Main">
        {links.map((link) => (
          <a key={link.targetId} className={styles.link} href={`#${link.targetId}`} onClick={scrollToTarget(link.targetId)}>
            {link.label}
          </a>
        ))}
        {actions}
      </Stack>
    </Stack>
  </header>
);
