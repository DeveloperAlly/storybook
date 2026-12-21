import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../test/renderWithProviders';
import { HomeScreen } from './HomeScreen';

describe('HomeScreen', () => {
  it('shows the intro, the trial entry point, the terms line and the sample book from the API', async () => {
    renderWithProviders(<HomeScreen />);
    expect(screen.getByRole('heading', { level: 1, name: /illustrated book/ })).toBeInTheDocument();
    expect(
      screen.getByText('By signing in you agree to the terms of use: all images are yours or you have permission to use them.'),
    ).toBeInTheDocument();
    expect(await screen.findByRole('region', { name: /Our Year/ })).toBeInTheDocument();
    expect(await screen.findByRole('option', { name: 'Night sky' })).toBeInTheDocument();
  });

  it('switches the sample book theme from the registry', async () => {
    renderWithProviders(<HomeScreen />);
    await screen.findByRole('option', { name: 'Rose' });
    await userEvent.selectOptions(screen.getByLabelText('Book theme'), 'theme_rose_v1');
    expect(screen.getByTestId('theme-scope-book').dataset.bookTheme).toBe('theme_rose_v1');
  });
});
