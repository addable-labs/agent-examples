# 9. Two agents that take turns

Two agents on one computer can get in each other's way when both start a heavy job,
or one that only one of them can use at a time, such as a test database. A lock
makes the second wait until the first is done.

[`examples/take-turns.sh`](../examples/take-turns.sh) starts two test runs at once,
without any agent:

```sh
sh examples/take-turns.sh
```

This is what it printed for us on a Mac:

```text
19:45:57 agent 1 asks for the lock
19:45:57 agent 2 asks for the lock
19:45:57 agent 1 has the lock
19:46:01 agent 1 is done, tests passed
19:46:01 agent 2 has the lock
19:46:05 agent 2 is done, tests passed
```

Which agent gets the lock first can vary.

To use it with real agents, tell each one to run its tests like this:

```sh
lockf -k /tmp/full-tests.lock npm test
```

On Linux the command is `flock /tmp/full-tests.lock npm test`.
