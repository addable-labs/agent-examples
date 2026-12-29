# 5. GitHub's issues, read only

These files connect an agent to GitHub's issues and let it read them, not change
them:

- Claude Code: [`examples/mcp/.mcp.json`](../examples/mcp/.mcp.json)
- Codex: [`examples/mcp/codex-config.toml`](../examples/mcp/codex-config.toml)

They are in a folder of their own, so nothing connects until you copy one: the first
to the top folder of your practice repository, the second to the end of
`~/.codex/config.toml`. You need a GitHub token that may only read issues in one
repository, in an environment variable called `GITHUB_PAT`.
[The article](https://addablelabs.se/blog/mcp-reaching-your-systems/) goes through it step by step.

Use a private practice repository. These three made-up issues fit this app:

```text
Title: The date field accepts 31 February
Text: I typed 2026-02-31 as my date of birth and the form said thank you.

Title: Add a phone number to the form
Text: Support wants to be able to call back. It should be optional.

Title: The same email address can sign up twice
Text: We have two rows for the same person in the users table.
```

Then ask:

```text
Which open issue is about the date field, and which file would you change to fix it?
```

We have not run this example in this repo.
