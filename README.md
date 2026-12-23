# Manual QA Testing Portfolio

A small local booking application and a professional manual QA artefact set. It demonstrates functional, negative, boundary, smoke, regression, traceability and defect-reporting work without claiming client experience.

## Stack and structure

- Vanilla HTML, CSS and JavaScript; Node.js test runner.
- `docs/`: plan, traceability and reproducible bug report.
- `tests/`: executable validation checks.
- `evidence/`: instructions for collecting only real evidence.

## Run

```bash
npm test
npm start
# open http://localhost:4173
```

`npm test` executes validation logic. Manual browser and compatibility cases are explicitly marked in the test plan; they are not represented as executed until run in the named environment.

## Seeded defect

`BUG-001` is intentional and documented in `docs/bug-reports.md`. Do not treat it as a production-ready behavior.
