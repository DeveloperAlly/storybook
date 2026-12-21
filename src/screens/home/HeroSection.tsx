import { useState } from 'react';
import { SectionIntro } from '../../ui/composites';
import { Badge, Button, Card, Stack, Text } from '../../ui/primitives';
import { homeCopy } from './copy';
import styles from './HomeScreen.module.css';
import { SignInPanel } from './SignInPanel';

/** Product intro, the free-trial entry point and sign-in. */
export const HeroSection = () => {
  const [notice, setNotice] = useState<string | null>(null);
  const showPending = () => {
    setNotice(homeCopy.hero.trialPending);
  };
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <Stack gap={6}>
        <SectionIntro id="home-title" level={1} title={homeCopy.hero.title}>
          {homeCopy.hero.lead}
        </SectionIntro>
        <Stack direction="row" gap={3} wrap>
          <Button onClick={showPending}>{homeCopy.hero.start}</Button>
        </Stack>
        <Card tone="soft" padding={5}>
          <Stack gap={3} align="start">
            <Badge>{homeCopy.hero.trialBadge}</Badge>
            <Text weight="bold">{homeCopy.hero.trial}</Text>
            <Text size="sm" tone="muted">
              {homeCopy.hero.trialDetail}
            </Text>
            <Button variant="secondary" size="sm" onClick={showPending}>
              {homeCopy.hero.trial}
            </Button>
          </Stack>
        </Card>
        <div role="status">{notice ? <Text size="sm" tone="accent">{notice}</Text> : null}</div>
      </Stack>
      <SignInPanel />
    </section>
  );
};
