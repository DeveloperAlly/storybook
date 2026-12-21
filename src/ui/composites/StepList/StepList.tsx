import { Card, Heading, Stack, Text } from '../../primitives';
import styles from './StepList.module.css';

export interface Step {
  title: string;
  body: string;
}

export interface StepListProps {
  steps: readonly Step[];
}

/** Numbered steps laid out as a responsive grid of cards. */
export const StepList = ({ steps }: StepListProps) => (
  <ol className={styles.list}>
    {steps.map((step, index) => (
      <Card as="li" key={step.title} padding={5}>
        <Stack gap={2}>
          <Text as="span" size="sm" tone="accent" weight="bold">
            {index + 1}
          </Text>
          <Heading level={3}>{step.title}</Heading>
          <Text tone="muted">{step.body}</Text>
        </Stack>
      </Card>
    ))}
  </ol>
);
