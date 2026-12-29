# 3. A reviewer that may only read

The reviewer is a second agent with a job of its own. It reads a change and writes
comments. The same reviewer is here in three formats:

- Claude Code: [`.claude/agents/reviewer.md`](../.claude/agents/reviewer.md). It has
  only tools that read, so it cannot change a file.
- Codex: [`.codex/agents/reviewer.toml`](../.codex/agents/reviewer.toml). Here
  "Do not edit files" is a request, not a limit.
- GitHub Copilot: [`.github/agents/reviewer.agent.md`](../.github/agents/reviewer.agent.md)

We have run the one for Claude Code.

First give the agent something to build:

```text
Add an optional phone number to the sign-up form.
```

Then ask for the review:

```text
Use the reviewer subagent to review the change in the sign-up form.
```

## What our agents answered

We ran this on 29 December 2026 with Claude Code 2.1.358 and Claude Opus 5.6, in a fresh copy of this repo. An agent does not answer the same way twice, so yours will differ.

The agent was allowed to edit files and to run the tests. After the first prompt it
had added the field, a new migration and tests, and run both test commands. It
also called the reviewer by itself, which found no problems.

After the second prompt the reviewer looked again and found more:

> The reviewer found no bug that someone using the form in a browser would hit. It did find that a hand-written request can crash the server. I tried to reproduce that, but the commands needed approval, so **these findings come from reading the code, not running it**. I read the same code and agree with the crash findings. I haven't changed anything since the review.
>
> **From the phone change**
> 1. **Crash (medium):** a direct request with `"phone": {"toString": 1}` makes `String(phone)` throw at `src/users.js:25`, which stops the server.
> 2. **Wrong types accepted (low):** `"phone": ["12345"]` is saved as `12345`, and `[]` is saved as no phone number. Refusing any phone value that isn't text would fix this and the crash above.
> 3. **Missing tests (low):**
>    - sending a phone number through the server
>    - leaving the field empty in the browser code
>    - the exact limits of 5 and 15 digits
>
> **Already there before the change**
>
> 4. **Crash (high):** `src/server.js:22` doesn't catch errors from `addUser`, so even `{"name": 1}` stops the server. This matters most, because anyone who can reach the server can do it.
> 5. **Impossible dates (low):** `src/dates.js:8` accepts dates such as `2023-02-31`.
> 6. **No message when the server is down (low):** `web/index.html:32` doesn't handle a failed request, so the user sees nothing or the previous message.
>
> The new migration file is still untracked, so include it in the commit. Without it, every valid sign-up fails.
>
> I recommend fixing 1 to 4 now, with tests, and leaving 5 and 6 for a separate change. Do you want me to do that?

The most serious finding was in our own code. In the version we ran, a form with a number where the name
should be stopped the server. We have fixed that since, so your reviewer will not
find it. The date it mentions is the bug from [example 1](1-a-bug-to-fix.md).

The same reviewer said "no problems" the first time and found several the second.
One review that finds nothing does not prove that nothing is wrong.

The phone number is also the example for a skill in [example 4](4-two-skills.md). To
do it again from the start, put everything back first, as the
[front page](../README.md#the-examples) shows.
