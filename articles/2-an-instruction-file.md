# 2. An instruction file

An agent can read your code, but it cannot guess how the project is installed and
tested. These files tell it:

- [`AGENTS.md`](../AGENTS.md) holds for the whole project.
- [`web/AGENTS.md`](../web/AGENTS.md) adds one line for the part that runs in the
  browser.
- [`CLAUDE.md`](../CLAUDE.md) and [`web/CLAUDE.md`](../web/CLAUDE.md) hold the
  single line `@AGENTS.md`, so that Claude Code reads the same files.

## See that it works

Ask your agent:

```text
Which tests must you run after a change in the web folder, and may you edit an old migration?
```

The answer should name `npm test` and `npm run test:web`, and say no to the second
question. We have not recorded an answer of our own to this one. In
[example 3](3-a-reviewer.md) our agent followed both rules without being
reminded: it ran both test commands and added a new migration instead of
editing an old one.
