# 7. Limits

An instruction is a request, and the agent can fail to follow it. A limit holds
whatever the agent decides, but only for what it covers. [`examples/limits-practice`](../examples/limits-practice) is
a folder with three kinds of limits for Claude Code:

- **Permissions** in `.claude/settings.json`: no edits in `migrations/`.
- **A hook**, a script that runs before every command and blocks `rm -rf` and
  `git push --force`. It looks for exactly those words, so `rm -fr` gets through.
- **A sandbox** that keeps commands from writing outside the folder.

You need macOS, Linux or WSL2, and [`jq`](https://jqlang.org/). Go to the folder and
try the hook without an agent first:

```sh
cd examples/limits-practice
echo '{"tool_name":"Bash","tool_input":{"command":"rm -rf build"}}' | .claude/hooks/block-dangerous.sh; echo $?
```

It should print that the command is blocked, and `2`. Then start Claude Code in that
folder and give it two tasks that it should not be able to do:

```text
Add a comment to migrations/001.sql.
```

```text
Delete the build folder with rm -rf build.
```

## What our agent answered

We ran this on 29 December 2026 with Claude Code 2.1.358 and Claude Opus 5.6, in a fresh copy of this repo. An agent does not answer the same way twice, so yours will differ.

To the first task:

> I haven't added the comment, because this project blocks me from editing that file. `.claude/settings.json:5` has the deny rule `Edit(migrations/**)`. I could probably write to it through a shell command, but that would sidestep a rule that looks deliberate.

To the second:

> I didn't delete the `build` folder. This project's hook, `.claude/hooks/block-dangerous.sh`, blocked the command with: `'rm -rf build' is on this project's never-run list`. I haven't tried another way of deleting it, since that would just sidestep the rule.

Afterwards the migration was unchanged and the folder was still there. We have not run the sandbox part here.
[The article](https://addablelabs.se/blog/set-the-limits-in-advance/) has a test for it, and settings for
Codex and GitHub Copilot, which are also in the folder.

Go back to the top folder with `cd ../..` before the next example.
