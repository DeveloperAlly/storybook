import type { Story } from '@ladle/react';
import { ImageSlot } from './ImageSlot';
import styles from './ImageSlot.stories.module.css';

export const Placeholder: Story = () => (
  <div className={styles.square}>
    <ImageSlot slotName="page-3" alt="A dog backing away from a wave" />
  </div>
);
