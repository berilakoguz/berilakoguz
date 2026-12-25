# Ders Atölyesi · Assessment Engine

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

Grading, submission tracking and course navigation for a programming practice platform, with 17 automated checks.

## Run the checks

```sh
node --test scripts/*.mjs
```

Use Node.js 24. This standalone selection uses the built-in test runner and requires no account or database.

## When should a grade be final?

A failed execution and a pending review represent different states. The test suite checks that an incomplete review cannot generate a final grade and that an alternative algorithm can earn full credit when it produces the expected result.

| Code criterion | Weight |
| --- | ---: |
| Input handling | 20% |
| Algorithm | 50% |
| Output | 20% |
| Boundary cases and generality | 10% |

The [assessment module](lib/code-assessment.mjs) derives evidence from test results. [Grading](lib/grading.mjs) combines scores. The [submission inbox](lib/submission-inbox.mjs) selects attempts and calculates metrics for each course.

The public edition contains these reusable modules and synthetic test fixtures. The classroom deployment, account records and embedded teaching materials are excluded.
