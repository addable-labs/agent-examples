#!/bin/sh
# Makes the next numbered migration file and prints its path.

name=$1
case "$name" in
  "" | *[!a-z0-9_]*)
    echo "Give a name in lower case with underscores, such as add_phone_to_users." >&2
    exit 1
    ;;
esac

top=$(git rev-parse --show-toplevel) || exit 1
cd "$top/migrations" || exit 1

last=$(ls | sed -n 's/^\([0-9][0-9]*\)_.*\.sql$/\1/p' | sort -n | tail -1)
file=$(printf '%03d_%s.sql' "$(expr "${last:-0}" + 1)" "$name")

printf -- '-- %s\n' "$(echo "$name" | tr '_' ' ')" > "$file"
echo "migrations/$file"
