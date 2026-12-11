# TODO

## Completed

- [x] **Add automatic browser language detection** — first-time visitors are redirected to English or French based on `navigator.languages`, while manual selections are preserved.
- [x] **Set the `<html lang>` attribute per locale** — the document language now matches the active locale.

## Up next

- [ ] **Commit the i18n changes** — the language switcher and browser detection work is complete and verified but still uncommitted.
- [ ] **Build the login and register pages** — replace the one-line placeholders with forms and validation, and translate all labels and errors.
- [ ] **Add authentication** — sessions, password hashing, auth middleware, and redirects for protected routes.
- [ ] **Design the core check-in flow** — create/manage daily and monthly tasks, check them off, and track progress.
- [ ] **Add accountability partners** — invite flow, partner view of missed check-ins, and email notifications for overdue tasks.
- [ ] **Polish localization** — add localized `not-found`/error pages and optionally allow language selection from the login page.
- [ ] **Add tests** — verify locale switching, browser language detection, auth flows, and task completion logic.
