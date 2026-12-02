# Validation

- ESLint: passed (`npm run lint`).
- Next.js production build and TypeScript checks: passed (`npm run build`).
- The standalone repository folder was installed with `npm ci --offline` and built successfully.
- Browser checks ran against the production server from this repository folder, using Chrome through Playwright.
- All 13 lab steps passed, including success, duplicate rejection, missing prerequisite, full course, 17-credit limit, and dropping then adding a course for a final 15 / 17 credits.
- Verified duplicate rejection takes precedence when a registered course becomes full.
- Verified prerequisite rejection takes precedence for a full course with a missing prerequisite.
- Verified unknown course codes display the custom 404 page, eligible course details, the root redirect, refresh returning to zero credits, and the Take action at a 390px mobile viewport without horizontal page overflow.
- No browser page errors were observed.

The 11 application screenshots show the actual browser output at each requested step, without a mouse pointer or automation cursor. The twelfth screenshot is an actual VS Code capture of the four validation checks; the unused right side of the editor was cropped to exclude the automation pointer. Screenshot content and application results were not composited or altered.
