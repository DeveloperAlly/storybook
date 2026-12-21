/** Words on the Home screen, kept apart from layout so they can be edited in one place. */
export const homeCopy = {
  brand: 'Storybook',
  tagline: 'tab on onlyfires.fun',
  nav: [
    { label: 'How it works', targetId: 'how-it-works' },
    { label: 'Sign in', targetId: 'sign-in' },
  ],
  darkMode: 'Dark mode',
  hero: {
    title: 'Turn your real moments into an illustrated book',
    lead: 'Upload photos of your characters, write a line per moment, pick a style. Read it page by page, or play it along to your song.',
    start: 'Start a book',
    trial: 'Make one template story free with your characters',
    trialBadge: 'Free trial',
    trialDetail:
      'Build your characters, then a fixed 6-page template story is drawn in one style. Keep the characters to grow it into a full book.',
    trialPending: 'The trial starts at the characters step, which arrives in the next increment.',
  },
  signIn: {
    title: 'Sign in',
    email: 'Email',
    emailHint: 'Sign-in is not connected in this proof of concept.',
    magicLink: 'Email me a sign-in link',
    google: 'Continue with Google',
    terms: 'By signing in you agree to the terms of use: all images are yours or you have permission to use them.',
  },
  sample: {
    eyebrow: 'Sample',
    title: 'See a finished book',
    lead: 'A made-up couple, one year, six moments. Turn the pages with the buttons or the arrow keys, and try another book theme.',
    themeLabel: 'Book theme',
    themeHint: 'Changes fonts, colours and text sizes. The pictures stay the same.',
  },
  howItWorks: {
    title: 'How it works',
    steps: [
      { title: 'Characters', body: 'Photos become a locked cartoon character sheet.' },
      { title: 'Moments', body: 'One line, a date and a place per page.' },
      { title: 'Style', body: 'Pick a look; compare and fix any page.' },
      { title: 'Share', body: 'Private link, with or without music.' },
    ],
  },
} as const;
