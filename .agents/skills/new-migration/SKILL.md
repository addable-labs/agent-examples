---
name: new-migration
description: Adds a change to the database as a new migration file. Use when a task needs a new table or column, or a change to one. Never edits a migration that is already there.
---

# New migration

1. Run `sh scripts/new-migration.sh <what_it_does>` from this skill's folder,
   for example with `add_phone_to_users`. It makes the next numbered file in
   `migrations/` and prints its path.
2. Write the SQL in that file. One file holds one change.
3. If the app reads or writes the new column, change the code and add a test.
4. Run `git diff --name-only HEAD -- migrations/` in the project's top folder.
   It must print nothing: a name there is an old migration that was changed.
   Put that file back as it was.
5. Run `npm test`. The tests build a database from all the migrations.
6. Tell the developer the name of the new file and what it does.
