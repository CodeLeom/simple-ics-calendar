# Contributing to simple-ics-calendar

Thanks for taking the time to improve **simple-ics-calendar**! This project focuses on providing a tiny, zero-dependency TypeScript library for generating `.ics` calendar files with timezone, recurrence, alarm, and multiple-event support. This guide walks you through reporting issues, setting up the project locally, and opening a pull request.

## Code of Conduct

We follow the [Contributor Covenant](https://www.contributor-covenant.org/version/2/1/code_of_conduct/). By participating, you agree to treat everyone with respect and to report unacceptable behavior through GitHub issues or maintainer contacts.

## Ways to Contribute

- **Report bugs:** Search existing issues first, then include reproduction steps, expected vs. actual behavior, and the environment (Node version, OS).
- **Request enhancements:** Explain the problem the feature solves. If the request affects the library surface, propose the new option names/shape.
- **Improve docs/examples:** Fix typos, expand docs, or add snippets that demonstrate new capabilities.
- **Code contributions:** Follow the workflow below, keep changes scoped, and add tests or usage examples when introducing new behavior.

If you are planning a large feature, open an issue or discussion first so we can align on scope and API design.

## Local Development Setup

1. **Fork & clone**
   ```bash
   git clone https://github.com/<your-username>/simple-ics-calendar.git
   cd simple-ics-calendar
   git remote add upstream https://github.com/CodeLeom/simple-ics-calendar.git
   ```
2. **Install dependencies** — Node.js 16+ (14+ supported) and npm 8+ are recommended.
   ```bash
   npm install
   ```
3. **Build the library** — compiles TypeScript from `src/` to `dist/`.
   ```bash
   npm run build
   ```
4. **Test locally** — import the build output in a scratch file/app:
   ```bash
   node -e "const { buildCalendar } = require('./dist'); console.log(buildCalendar({ title: 'Test', start: new Date(), end: new Date(Date.now()+3600000), isUtc: true }));"
   ```
5. **Link in another project (optional)** — `npm link` from this repo, then `npm link simple-ics-calendar` in the consumer project to try it in a real scenario.

> Note: do not commit the `dist/` directory. Only the maintainers publish builds.

## Project Conventions

- **TypeScript-first:** All source lives in `src/`. Export new types from `src/types.ts` and re-export from `src/index.ts`.
- **Zero runtime dependencies:** Keep the package dependency-free. Reach for built-in Node/Intl APIs or optional peer dependencies only when strictly necessary.
- **Formatting:** Use 2-space indentation, single quotes are acceptable where they already exist, and keep line width reasonable (~100 cols). If you use a formatter, ensure it doesn’t introduce unrelated churn.
- **Error handling:** Throw descriptive `Error` objects when rejecting invalid input (see `formatDateTime` for examples).
- **Docs & types:** Update `README.md`, JSDoc comments, and exported TypeScript declarations when you add or change API surfaces.

## Pull Request Workflow

1. Create a feature branch: `git checkout -b feat/short-description`.
2. Make your changes in `src/` plus any relevant docs.
3. Run `npm run build` and ensure there are no TypeScript errors.
4. Manually smoke-test by generating an `.ics` string that exercises the new code (timezone, recurrence, etc.).
5. Commit with a clear message (e.g., `feat: add BYMONTHDAY support`).
6. Rebase on `dev` if needed and push your branch.
7. Open a PR describing:
   - What changed and why
   - Any new options/fields
   - How you tested it (commands or sample script)

Maintainers will review for correctness, API stability, and documentation coverage.

### PR Checklist

- [ ] `npm run build` succeeds without warnings.
- [ ] Docs/examples updated if API or behavior changed.
- [ ] No generated artifacts (`dist/`, `.tsbuildinfo`) committed.
- [ ] New options validated (guards, default values).
- [ ] Linked issue referenced (if applicable).

## Release Process (Maintainers)

1. Review & merge PRs ensuring `dev` builds cleanly.
2. Update `package.json` version following SemVer (patch for fixes, minor for new features, major for breaking changes).
3. `npm run build`
4. Push to `main`
5. `npm run build`
6. `npm publish`

## Need Help?

Open an issue on GitHub with as much detail as possible. Thank you for helping make `simple-ics-calendar` better for everyone!
