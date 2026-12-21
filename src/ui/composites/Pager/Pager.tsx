import { Button, Stack, Text } from '../../primitives';
import styles from './Pager.module.css';

export interface PagerProps {
  label: string;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  prevLabel?: string;
  nextLabel?: string;
  prevText?: string;
  nextText?: string;
}

/** Previous / next controls with a live position label. */
export const Pager = ({ label, canPrev, canNext, onPrev, onNext, prevLabel = 'Previous page', nextLabel = 'Next page', prevText = 'Previous', nextText = 'Next' }: PagerProps) => (
  <Stack direction="row" align="center" justify="between" gap={3}>
    <Button variant="secondary" size="sm" onClick={onPrev} disabled={!canPrev} aria-label={prevLabel}>
      {prevText}
    </Button>
    <Text as="span" size="sm" tone="muted" className={styles.label}>
      <span aria-live="polite">{label}</span>
    </Text>
    <Button variant="secondary" size="sm" onClick={onNext} disabled={!canNext} aria-label={nextLabel}>
      {nextText}
    </Button>
  </Stack>
);
