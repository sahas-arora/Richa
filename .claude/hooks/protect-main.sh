#!/usr/bin/env bash
# Blocks Claude from committing, pushing or merging on/to main.
# Claude Code passes the tool call as JSON on stdin; exit code 2 blocks it and shows the message to Claude.
cmd="$(cat | tr '\n' ' ')"

if printf '%s' "$cmd" | grep -Eq 'gh +pr +merge'; then
  echo "BLOCKED: Pull Requests are merged by a person on GitHub.com, not from here." >&2
  exit 2
fi

printf '%s' "$cmd" | grep -Eq 'git +(commit|push|merge|rebase|reset +--hard)' || exit 0

if printf '%s' "$cmd" | grep -Eq 'git +push[^"]*( main\b|:main\b)'; then
  echo "BLOCKED: never push to main. Push the feature branch and open a Pull Request on GitHub." >&2
  exit 2
fi

if printf '%s' "$cmd" | grep -Eq 'git +(checkout|switch) +(main|master)\b'; then
  echo "BLOCKED: don't switch to main and change it in the same command. Work on a feature branch." >&2
  exit 2
fi

branch="$(git symbolic-ref --short HEAD 2>/dev/null)"
if [ "$branch" = "main" ] || [ "$branch" = "master" ]; then
  echo "BLOCKED: you are on $branch. Create a branch first: git checkout -b upgrade/<page-name>" >&2
  exit 2
fi
exit 0
