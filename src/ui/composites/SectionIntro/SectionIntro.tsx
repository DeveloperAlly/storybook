import type { ReactNode } from 'react';
import { Heading, Stack, Text } from '../../primitives';

export interface SectionIntroProps {
  id: string;
  level?: 1 | 2;
  eyebrow?: ReactNode;
  title: string;
  children?: ReactNode;
}

/** Eyebrow, heading and lead text at the top of a section. */
export const SectionIntro = ({ id, level = 2, eyebrow, title, children }: SectionIntroProps) => (
  <Stack gap={3}>
    {eyebrow}
    <Heading level={level} id={id}>
      {title}
    </Heading>
    {children ? (
      <Text size="lg" tone="muted">
        {children}
      </Text>
    ) : null}
  </Stack>
);
