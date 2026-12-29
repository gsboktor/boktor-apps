# features/resume-page

`ResumePage`: shows the resume PDF, tilts it toward the mouse, and opens the file on a click.

- The app supplies three things that this module needs: the file `/assets/george-boktor-resume.pdf`, the character maps in `/cmaps/`,
  and the `pdfjs` worker, which `packages/boktor-portfolio/src/main.tsx` sets.
- The entrance is a sequence: a ball slides in from a random side, then expands to the size of the page, then becomes white.
  `useResumeEntrance` controls it. The download overlay and the resize animation wait until `isEntering` is false.
- `useResumeEntrance` reads the window size when the module loads, not when the page opens.
