#!/usr/bin/env bash
set -euo pipefail

branch=package
source=$(git rev-parse --short HEAD)
work=$(mktemp -d)
new=
trap 'git worktree remove --force "$work"; if [[ $new ]]; then git branch --quiet --delete --force "$new" 2>/dev/null || true; fi' EXIT

if git fetch --depth 1 origin "$branch" 2>/dev/null; then
  git worktree add --detach "$work" FETCH_HEAD
else
  git worktree add --detach "$work"
  new="$branch-$(basename "$work")"
  git -C "$work" checkout --quiet --orphan "$new"
fi

git -C "$work" rm -rfq --ignore-unmatch .
cp -R dist/. "$work"
git -C "$work" add --all --force
if git -C "$work" diff --cached --quiet; then
  echo 'The package did not change.'
  exit
fi

git -C "$work" -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' commit --quiet --message "build: package from $source"
git -C "$work" push origin "HEAD:refs/heads/$branch"
