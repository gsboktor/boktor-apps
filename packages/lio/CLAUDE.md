# lio

The React web app of lio, which shows the logo and `AuthPage`.

- It has no router and no state yet. `src/app/app.tsx` is the only screen.
- `src/styles.css` lists the folders that Tailwind scans. Add a line when a module in a new folder uses Tailwind classes.
- `lio-desktop` loads this app from port 4202, and `lio-e2e` uses the preview on port 4300. Change the ports together.
