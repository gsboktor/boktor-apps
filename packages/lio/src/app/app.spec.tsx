import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';

import App from './app';

it('shows the logo and the sign-in options', () => {
  render(<App />);

  expect(screen.getByRole('img', { name: 'logo' }).getAttribute('src')).toBe('/lio.png');
  expect(screen.getByRole('heading', { name: 'Create Your Account' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Create Account' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Sign in with Google' })).toBeTruthy();
});
