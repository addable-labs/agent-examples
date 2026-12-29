#!/bin/sh
# Runs the tests. Only if they fail does Claude Code start, in a new session
# that answers once and ends.
cd "$(git rev-parse --show-toplevel)" || exit 1

npm test > nightly.log 2>&1 ||
  claude -p "The tests failed. Read nightly.log and tell me in two sentences what broke. Do not change anything."
