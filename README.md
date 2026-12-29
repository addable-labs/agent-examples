# agent-examples

A small sign-up app to try AI coding agents on. It holds the examples from
[our blog](https://addablelabs.se/blog/), so you can run them instead of only
reading about them.

## Start

You need [Node](https://nodejs.org/) 22.18 or later and a coding agent, such as
Claude Code, Codex or GitHub Copilot.

```sh
git clone https://github.com/addable-labs/agent-examples
cd agent-examples
npm test
npm start
```

`npm start` starts the app: open http://localhost:3000 in your browser, and stop
it with Ctrl+C when you have seen it. The app uses no packages, so there is nothing
else to install.

Then start your agent in the same folder, for example by typing `claude`, and give
it this task:

```text
The date field accepts 31 February. Fix it and add a test.
```

The bug is real, and it is there on purpose. [Example 1](articles/1-a-bug-to-fix.md)
shows what our agent did with it.

## The examples

| Example | Article | Files |
| --- | --- | --- |
| [1. A bug to fix](articles/1-a-bug-to-fix.md) | [What makes a chat an AI agent](https://addablelabs.se/blog/what-makes-a-chat-an-ai-agent/) | `src/dates.js` |
| [2. An instruction file](articles/2-an-instruction-file.md) | [The instruction file](https://addablelabs.se/blog/the-instruction-file/) | `AGENTS.md`, `web/AGENTS.md`, `CLAUDE.md` |
| [3. A reviewer that may only read](articles/3-a-reviewer.md) | [Agents with a scope each](https://addablelabs.se/blog/agents-with-a-scope-each/) | `.claude/agents/`, `.codex/agents/`, `.github/agents/` |
| [4. Two skills](articles/4-two-skills.md) | [Skills for repeatable work](https://addablelabs.se/blog/skills-for-repeatable-work/) | `.agents/skills/` |
| [5. GitHub's issues, read only](articles/5-github-issues.md) | [MCP: reaching your systems](https://addablelabs.se/blog/mcp-reaching-your-systems/) | `examples/mcp/` |
| [6. A daily summary](articles/6-a-daily-summary.md) | [Where the agent runs](https://addablelabs.se/blog/where-the-agent-runs/) | `examples/workflows/` |
| [7. Limits](articles/7-limits.md) | [Set the limits in advance](https://addablelabs.se/blog/set-the-limits-in-advance/) | `examples/limits-practice/` |
| [8. Tests first, an agent only if they fail](articles/8-tests-first.md) | Not published yet | `examples/nightly-check.sh` |
| [9. Two agents that take turns](articles/9-take-turns.md) | Not published yet | `examples/take-turns.sh` |

Each page says what to type, whether we have run it and what came out.

To start over between two examples, put everything back as it was. This deletes
all your changes in the folder:

```sh
git checkout .
git clean -fd
rm -f app.db
```

Two more articles use [Gaimer](https://github.com/addable-labs/gaimer), a larger
open-source app of ours, because a small app like this one fills very little of
an agent's context.

## Before you let an agent loose

An agent can change files and run commands on your computer. Work in a copy you
can throw away, and read what it wants to run before you say yes.

## Licence

[MIT](LICENSE). The app and the texts were written by AI agents at
[Addable Labs](https://addablelabs.se/).
