import { Button, Card, Field, Heading, Stack, Text } from '../../ui/primitives';
import { homeCopy } from './copy';

/** Sign-in as designed. Not connected: this proof of concept has no auth. */
export const SignInPanel = () => (
  <Card as="aside" padding={6} aria-labelledby="sign-in">
    <Stack gap={4}>
      <Heading level={2} size="xl" id="sign-in">
        {homeCopy.signIn.title}
      </Heading>
      <Field id="sign-in-email" label={homeCopy.signIn.email} hint={homeCopy.signIn.emailHint} type="email" autoComplete="email" disabled />
      <Button fullWidth disabled>
        {homeCopy.signIn.magicLink}
      </Button>
      <Button variant="secondary" fullWidth disabled>
        {homeCopy.signIn.google}
      </Button>
      <Text size="sm" tone="muted">
        {homeCopy.signIn.terms}
      </Text>
    </Stack>
  </Card>
);
