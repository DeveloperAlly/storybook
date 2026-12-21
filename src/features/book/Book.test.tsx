import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { sampleBook } from '../../mocks/fixtures/sampleBook';
import { Book } from './Book';

const goTo = async (times: number) => {
  for (let i = 0; i < times; i += 1) await userEvent.click(screen.getByRole('button', { name: 'Next page' }));
};

describe('Book renderer', () => {
  it('opens on the cover with the title as live text over the cover slot', () => {
    render(<Book book={sampleBook} />);
    const page = screen.getByRole('article', { name: 'Cover, 1 of 7' });
    expect(within(page).getByText('Our Year')).toBeInTheDocument();
    expect(within(page).getByRole('img', { name: /klein_S1_flat_M1_v2photos/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
  });

  it('turns pages with the buttons and the arrow keys', async () => {
    render(<Book book={sampleBook} />);
    await goTo(1);
    expect(screen.getByRole('article', { name: 'Dedication, 2 of 7' })).toBeInTheDocument();
    screen.getByRole('region', { name: /Our Year/ }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('article', { name: 'Page 1, 3 of 7' })).toBeInTheDocument();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('article', { name: 'Dedication, 2 of 7' })).toBeInTheDocument();
  });

  it('renders words as a separate text layer with the page style, positioned as a share of the page', async () => {
    render(<Book book={sampleBook} />);
    await goTo(4);
    const words = screen.getByText(/Biscuit met the sea/);
    const layer = words.parentElement;
    expect(layer).toHaveAttribute('data-font', 'handwritten');
    expect(layer).toHaveAttribute('data-colour', 'theme-accent');
    expect(layer).toHaveAttribute('data-backing', 'none');
    expect(layer?.style.getPropertyValue('--tl-x')).toBe('8.00%');
    expect(layer?.style.getPropertyValue('--tl-y')).toBe('70.00%');
    expect(screen.getByRole('img', { name: /backing away from a wave.*\(image to come\)/ })).toBeInTheDocument();
  });

  it('ends on the end page with Next disabled', async () => {
    render(<Book book={sampleBook} />);
    await goTo(6);
    expect(screen.getByRole('article', { name: 'End page, 7 of 7' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  });
});
