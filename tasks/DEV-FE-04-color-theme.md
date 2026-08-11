# DEV-FE-04 — Persistent color theme

**Difficulty:** Beginner to intermediate · **Expected effort:** 3 hours

Make the existing theme button switch between the supplied light design and a readable dark theme.

## Allowed files

- `src/features/theme/ThemeToggle.jsx`
- Theme variables/rules in `src/styles.css`
- `src/App.test.jsx`

## Acceptance criteria

- Button toggles light and dark themes without reloading.
- Choice is saved in `localStorage` and restored on the next visit.
- Button accessible name describes the next action.
- Text, controls and cards remain readable in both themes.
- Add tests for toggle and persistence.
- `npm run check` passes.
