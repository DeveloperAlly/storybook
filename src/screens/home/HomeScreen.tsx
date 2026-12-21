import { siteConfig } from '../../api';
import { SampleBook } from '../../features/sample-book';
import { AppHeader, AppThemeToggle, SectionIntro, StepList } from '../../ui/composites';
import { Badge, Stack } from '../../ui/primitives';
import { homeCopy } from './copy';
import { HeroSection } from './HeroSection';
import styles from './HomeScreen.module.css';

/** Home: what Storybook is, how to try it, and a real sample book. Composition only. */
export const HomeScreen = () => (
  <>
    <AppHeader
      brand={homeCopy.brand}
      tagline={homeCopy.tagline}
      links={homeCopy.nav}
      actions={<AppThemeToggle label={homeCopy.darkMode} onThemeId="app-dark" offThemeId="app-light" />}
    />
    <main className={styles.main}>
      <HeroSection />
      <Stack as="section" gap={5} aria-labelledby="sample-title" className={styles.section}>
        <SectionIntro id="sample-title" title={homeCopy.sample.title} eyebrow={<Badge>{homeCopy.sample.eyebrow}</Badge>}>
          {homeCopy.sample.lead}
        </SectionIntro>
        <SampleBook slug={siteConfig.sampleBookSlug} themeLabel={homeCopy.sample.themeLabel} themeHint={homeCopy.sample.themeHint} />
      </Stack>
      <Stack as="section" gap={5} aria-labelledby="how-it-works" className={styles.section}>
        <SectionIntro id="how-it-works" title={homeCopy.howItWorks.title} />
        <StepList steps={homeCopy.howItWorks.steps} />
      </Stack>
    </main>
  </>
);
