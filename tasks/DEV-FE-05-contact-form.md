# DEV-FE-05 — Validated contact form

**Difficulty:** Beginner · **Expected effort:** 3 hours

Add client-side validation and a success state. This task must not send data anywhere.

## Allowed files

- `src/features/contact/ContactForm.jsx`
- Contact-related rules in `src/styles.css`
- `src/App.test.jsx`

## Acceptance criteria

- Name and message are required; email must have a valid shape.
- Errors appear next to fields and are programmatically associated with them.
- Invalid submission focuses the first invalid field.
- Valid submission shows a confirmation and clears the fields.
- No network request is made.
- Add one invalid and one valid submission test.
- `npm run check` passes.
