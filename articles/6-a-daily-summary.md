# 6. A daily summary

An agent can also run on GitHub, on a schedule. Each of these files writes a summary
of yesterday's commits:

- [Claude Code](../examples/workflows/daily-summary-claude-code.yml)
- [Codex](../examples/workflows/daily-summary-codex.yml)
- [GitHub Copilot](../examples/workflows/daily-summary-github-copilot.yml)

To use one, copy it to `.github/workflows/daily-summary.yml` in a private repository
of your own and add the secret it names. [The
article](https://addablelabs.se/blog/where-the-agent-runs/) shows how, and what a run costs.

They do not run in this repo, because each needs a key of its own. We have only
checked that the files are valid YAML.
