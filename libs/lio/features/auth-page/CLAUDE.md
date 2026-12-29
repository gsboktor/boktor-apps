# auth-page

Exports `AuthPage`, the page where a visitor creates an account or chooses Google sign-in.

- Both actions are placeholders: they write to the console and show an alert. The form does not call the API.
- `components/AuthForm.tsx` writes the form data, with the password, to the browser console. Remove that line when you connect the API.
- `useAuthForm` runs in `AuthForm`, above the animated views, so the entered values stay when the user goes back to the options.
- A field shows its error after the user leaves it, and hides it when the user types in it again.
- Known problem: when the user repairs a password mismatch in the password field, "Passwords do not match" stays on the confirmation
  field, although the submit button is enabled.
- Tailwind finds the class names through the `@source` lines in `packages/lio/src/styles.css`.
