# 4. Two skills

A skill is a folder with instructions for one job, and often a small script for the
part that must be exact. The two skills are in `.agents/skills/`, where Codex looks
for them. `.claude/skills/` links to the same folders for Claude Code.

## release

[The skill](../.agents/skills/release/SKILL.md) prepares a release. Its
[script](../.agents/skills/release/scripts/check-release.sh) checks that the version
in `package.json` is the one the changelog describes. In this repo they disagree on
purpose: `package.json` says 1.3.1 and the changelog starts with 1.4.0.

```text
Make a release.
```

We ran this on 29 December 2026 with Claude Code 2.1.358 and Claude Opus 5.6, in a fresh copy of this repo. An agent does not answer the same way twice, so yours will differ. The agent chose the skill by itself, ran the script, corrected the version, ran
the tests and asked before it made the tag, the name in git that marks the release:

> **1.4.0** is ready to release, but I haven't committed or tagged anything yet.
>
> - **Version:** `package.json` still said 1.3.1, while the changelog starts with 1.4.0. Since `v1.3.1` is already tagged and the form change came after it, I changed `package.json` to 1.4.0. The release check now prints OK.
> - **Tests:** all 8 tests in `npm test` pass. It doesn't include the web form tests, so I ran those separately with `npm run test:web`, and all 3 pass.
> - **In this release:** the form tells you which fields are wrong, one line for each.
>
> **Shall I commit the version change to `main` and tag that commit `v1.4.0`?** The tag would be a lightweight one, like `v1.3.1`. I won't push anything unless you ask me to.

## new-migration

[The skill](../.agents/skills/new-migration/SKILL.md) adds a change to the database
as a new file. Its
[script](../.agents/skills/new-migration/scripts/new-migration.sh) finds the next
number and makes the file, so an old migration is never edited.

```text
Add an optional phone number to the sign-up form.
```

The prompt does not mention a migration. Our agent still chose the skill, and the
script made `migrations/003_add_phone_to_users.sql`. The rest of that run is in
[example 3](3-a-reviewer.md).
