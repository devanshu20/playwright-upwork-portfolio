# Playwright Upwork Portfolio

A portfolio-ready Playwright + TypeScript end-to-end test suite — the proof
asset for freelance QA automation work. It shows a client, in one repo, that
you can write clean, reliable automated tests: role/label locators, web-first
assertions, a Page Object Model, and a suite that runs in CI on every push.

**5 tests, all passing** (verified 6 December 2026 — see the note at the
bottom). Two flows against the public demo site
`the-internet.herokuapp.com`:

- **Login** (`tests/login.spec.ts`) — log in and log out; wrong password and
  wrong username both show an error and stay on the login page.
- **Form controls** (`tests/form-controls.spec.ts`) — dropdown keeps the
  selected option; checkboxes can be checked and unchecked.

## What's inside

| File | What it shows a client |
|---|---|
| `tests/login.spec.ts` | Login flow, success + two failure paths |
| `tests/form-controls.spec.ts` | Dropdown and checkbox form controls |
| `tests/pages/login.page.ts` | Page Object Model — locators in one place, tests read like stories |
| `playwright.config.ts` | `baseURL`, trace + screenshot + video on failure, HTML report |
| `.github/workflows/playwright.yml` | CI: installs, runs the suite on every push and PR |
| `UPWORK-PROFILE.md` | The Upwork profile draft + first proposal template for this repo |

No `waitForTimeout` anywhere. No hard-coded real credentials — the demo
site's public test account only.

## Run it

Node 22 or newer required (`node -v` to check).

```bash
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report
```

## Push it to GitHub

The repo is already initialised with a first commit. Create an empty repo
on GitHub (do not add a README there), then:

```bash
git remote add origin https://github.com/<your-username>/playwright-upwork-portfolio.git
git push -u origin main
```

Put the repo link in your Upwork profile (draft in `UPWORK-PROFILE.md`).
The green CI run on the repo is the proof a client sees — no screenshots
needed.

## Verification note

The 5 tests were run green here on 6 December 2026 against a local mirror
of the demo pages, because this machine's network proxy blocks the browser
from reaching the live site. The mirror copies the exact DOM the tests rely
on (labels, button names, `#flash`, `#dropdown`, checkboxes), and the same
suite runs against the **live** site in GitHub Actions on every push — that
CI run is the real verification. If a test ever fails in CI, the trace,
screenshot, and video on failure will show exactly where.
