#!/bin/sh
# Starts two full test runs at once. The lock lets one run at a time, so the
# second waits until the first has ended.
cd "$(git rev-parse --show-toplevel)" || exit 1

lock=${TMPDIR:-/tmp}/agent-examples-tests.lock
if command -v lockf >/dev/null; then
  take="lockf -k"   # macOS
else
  take="flock"      # Linux
fi

run() {
  echo "$(date +%T) agent $1 asks for the lock"
  $take "$lock" sh -c '
    echo "$(date +%T) agent $1 has the lock"
    sleep 3   # our tests are quick, so this stands for a longer run
    if npm test >/dev/null 2>&1; then result=passed; else result=failed; fi
    echo "$(date +%T) agent $1 is done, tests $result"
  ' sh "$1"
}

run 1 &
run 2 &
wait
