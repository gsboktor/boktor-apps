import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AuthPage } from '../index';

const typeInto = (label: string, value: string) => {
  const field = screen.getByLabelText(label);
  fireEvent.change(field, { target: { value } });
  fireEvent.blur(field);
};

const isSubmitEnabled = () => !screen.getByRole('button', { name: 'Create Account' }).hasAttribute('disabled');

const openCreateAccountForm = async () => {
  render(<AuthPage />);
  fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));
  await screen.findByLabelText('Email Address');
};

describe('AuthPage', () => {
  afterEach(() => jest.restoreAllMocks());

  it('starts with the sign-in options', () => {
    render(<AuthPage />);

    expect(screen.getByRole('button', { name: 'Create Account' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Sign in with Google' })).toBeTruthy();
    expect(screen.queryByLabelText('Email Address')).toBeNull();
  });

  it.each([
    ['Email Address', '', 'Email is required'],
    ['Email Address', 'ada', 'Please enter a valid email address'],
    ['Password', 'short', 'Password must be at least 8 characters'],
    ['Password', 'longenough', 'Password must contain uppercase, lowercase, number, and special character'],
    ['Confirm Password', '', 'Please confirm your password'],
    ['Confirm Password', 'different', 'Passwords do not match'],
  ])('shows an error when the user leaves %s with the value "%s"', async (label, value, message) => {
    await openCreateAccountForm();

    typeInto(label, value);

    expect(screen.getByRole('alert').textContent).toBe(message);
    expect(isSubmitEnabled()).toBe(false);
  });

  it('removes the error when the user types again', async () => {
    await openCreateAccountForm();
    typeInto('Email Address', 'ada');

    fireEvent.change(screen.getByLabelText('Email Address'), { target: { value: 'ada@' } });

    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('checks the confirmation again when the password changes', async () => {
    await openCreateAccountForm();
    typeInto('Password', 'Passw0rd!');
    typeInto('Confirm Password', 'Passw0rd!');

    typeInto('Password', 'Passw0rd!2');

    expect(screen.getByRole('alert').textContent).toBe('Passwords do not match');
  });

  it('enables the submit button when all fields are valid', async () => {
    await openCreateAccountForm();

    typeInto('Email Address', 'ada@example.com');
    typeInto('Password', 'Passw0rd!');
    typeInto('Confirm Password', 'Passw0rd!');

    expect(screen.queryByRole('alert')).toBeNull();
    expect(isSubmitEnabled()).toBe(true);
  });

  it('does not write the password to the console on submit', async () => {
    const log = jest.spyOn(console, 'log').mockImplementation();
    const alert = jest.spyOn(window, 'alert').mockImplementation();
    await openCreateAccountForm();
    typeInto('Email Address', 'ada@example.com');
    typeInto('Password', 'Passw0rd!');
    typeInto('Confirm Password', 'Passw0rd!');

    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));

    await waitFor(() => expect(alert).toHaveBeenCalled());
    expect(log).not.toHaveBeenCalled();
  });

  it('keeps the entered values when the user goes back to the options', async () => {
    await openCreateAccountForm();
    typeInto('Email Address', 'ada@example.com');

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    await screen.findByRole('button', { name: 'Sign in with Google' });
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));

    expect(await screen.findByDisplayValue('ada@example.com')).toBeTruthy();
  });
});
