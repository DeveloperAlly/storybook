import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Badge, Button, Card, Field, Heading, ImageSlot, Select, Stack, Text, Toggle } from '.';

describe('primitives', () => {
  it('Button renders a button by default and a link with href', () => {
    const { rerender } = render(<Button>Go</Button>);
    expect(screen.getByRole('button', { name: 'Go' })).toHaveAttribute('type', 'button');
    rerender(<Button href="#x">Go</Button>);
    expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute('href', '#x');
  });

  it('Text and Heading render the requested element and variant', () => {
    render(
      <>
        <Heading level={2}>Title</Heading>
        <Text as="span" tone="muted">
          Body
        </Text>
      </>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Title' })).toHaveAttribute('data-size', 'xxl');
    expect(screen.getByText('Body').tagName).toBe('SPAN');
    expect(screen.getByText('Body')).toHaveAttribute('data-tone', 'muted');
  });

  it('Stack and Card expose layout through data attributes, not inline styles', () => {
    render(
      <Stack direction="row" gap={3} aria-label="row">
        <Card aria-labelledby="c">
          <span id="c">Card</span>
        </Card>
      </Stack>,
    );
    const row = screen.getByLabelText('row');
    expect(row).toHaveAttribute('data-gap', '3');
    expect(row).not.toHaveAttribute('style');
  });

  it('Badge renders its label', () => {
    render(<Badge tone="accent">New</Badge>);
    expect(screen.getByText('New')).toHaveAttribute('data-tone', 'accent');
  });

  it('ImageSlot shows the image when it has a source and a labelled placeholder when it does not', () => {
    const { rerender } = render(<ImageSlot src="/a.jpg" alt="A beach" slotName="page-3" />);
    expect(screen.getByRole('img', { name: 'A beach' })).toHaveAttribute('src', '/a.jpg');
    rerender(<ImageSlot alt="A beach" slotName="page-3" />);
    expect(screen.getByRole('img', { name: 'A beach (image to come)' })).toBeInTheDocument();
    expect(screen.getByText('slot: page-3')).toBeInTheDocument();
  });

  it('Field links its label and hint', () => {
    render(<Field id="email" label="Email" hint="We never share it" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-describedby', 'email-hint');
  });

  it('Select reports the chosen value', async () => {
    const onChange = vi.fn();
    render(
      <Select
        id="t"
        label="Theme"
        value="a"
        onChange={onChange}
        options={[
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
        ]}
      />,
    );
    await userEvent.selectOptions(screen.getByLabelText('Theme'), 'b');
    expect(onChange).toHaveBeenCalledWith('b');
  });

  it('Toggle is a switch that flips its state', async () => {
    const onChange = vi.fn();
    render(<Toggle label="Dark mode" checked={false} onChange={onChange} />);
    const toggle = screen.getByRole('switch', { name: 'Dark mode' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(toggle);
    expect(onChange).toHaveBeenCalledWith(true);
  });
});
