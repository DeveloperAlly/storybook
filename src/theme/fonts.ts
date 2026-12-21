/** Font stacks. The only place font families are named. System fonts only, so the sandboxed preview needs no network. */
export const fontStacks = {
  storybookSerif: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif",
  classic: "Baskerville, 'Baskerville Old Face', 'Libre Baskerville', 'Times New Roman', serif",
  handwritten: "'Segoe Print', 'Bradley Hand', 'Chalkboard SE', 'Comic Sans MS', cursive",
  sans: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
} as const;
