# 8. Tests first, an agent only if they fail

A check that wakes an agent every night costs something every night, even when all is
well. [`examples/nightly-check.sh`](../examples/nightly-check.sh) runs the tests
first. Only if they fail does it start Claude Code, which answers once and ends.

Run it as it is. The tests pass, so nothing more happens:

```sh
sh examples/nightly-check.sh
```

Now break something. In `src/dates.js`, change `month <= 12` to `month <= 11` and run
the script again.

## What our agent answered

We ran this on 29 December 2026 with Claude Code 2.1.358 and Claude Opus 5.6, in a fresh copy of this repo. An agent does not answer the same way twice, so yours will differ.

> An uncommitted change to `isValidDate` in `src/dates.js:8` lowered the month limit from 12 to 11, so every December date, such as the tests' `1990-12-10`, is now rejected as invalid. That one mistake explains all 3 failures out of 8 tests: the date check returns false, the correct sign-up form gets a 400 instead of a 201, and the new user is never saved to the database.

Put the file back with `git checkout src/dates.js`
