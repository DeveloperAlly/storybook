import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useCssVars } from './useCssVars';

const Probe = ({ vars }: { vars: Readonly<Record<string, string | undefined>> }) => {
  const ref = useCssVars<HTMLDivElement>(vars);
  return <div ref={ref} data-testid="probe" />;
};

describe('useCssVars', () => {
  it('removes a variable when it becomes undefined or leaves the set', () => {
    const { getByTestId, rerender } = render(<Probe vars={{ '--x': '10%', '--colour': 'red' }} />);
    const el = getByTestId('probe');
    expect(el.style.getPropertyValue('--x')).toBe('10%');
    rerender(<Probe vars={{ '--x': undefined, '--colour': 'red' }} />);
    expect(el.style.getPropertyValue('--x')).toBe('');
    rerender(<Probe vars={{}} />);
    expect(el.style.getPropertyValue('--colour')).toBe('');
  });
});
