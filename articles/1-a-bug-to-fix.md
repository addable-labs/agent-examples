# 1. A bug to fix

The sign-up form asks for a date of birth, and it accepts 31 February. The tests
pass, because none of them tries such a date.

Start your agent in this folder and give it the task:

```text
The date field accepts 31 February. Fix it and add a test.
```

Watch what it does on its own: it finds the file, changes it, runs the tests and
reads the result.

## What our agent answered

We ran this on 29 December 2026 with Claude Code 2.1.358 and Claude Opus 5.6, in a fresh copy of this repo. An agent does not answer the same way twice, so yours will differ.

> The fix is in and I'm wrapping up: the date field now refuses 31 February, and all tests pass (`npm test` and `npm run test:web`).
>
> - **Cause:** `isValidDate` in `src/dates.js` only checked that the day was between 1 and 31, whatever the month.
> - **Fix:** it now checks the day against the real length of that month, including leap years. 31 April and 29 February 2023 are refused too, while 29 February 2024 is still accepted.
> - **Tests:** I added two to `test/dates.test.js`, one for days a month doesn't have and one for leap years. Both failed before the fix.
>
> I left two things alone:
> - Someone who enters 31 February still sees "Enter a date as YYYY-MM-DD.", which is a bit misleading because the format is right. "Enter a real date as YYYY-MM-DD." would be clearer.
> - Users who already signed up with an impossible date are still in the database, as the check only applies to new sign-ups.
>
> Nothing is committed yet, and I didn't add a changelog line.

The agent was allowed to edit files and to run the tests. It changed two files, `src/dates.js` and `test/dates.test.js`, and the run cost
about $0.20 at list price.

Before you go on, put the files back with `git checkout .`
