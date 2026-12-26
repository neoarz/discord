#!/usr/bin/env bash
set -euo pipefail

folder=${1:?Pass the name of the repository}
out=build/client

BASE_PATH="/$folder/" bun run build
# React Router puts the pages into a folder of that name, and GitHub adds the name itself.
cp -R "$out/$folder/." "$out/"
rm -r "${out:?}/$folder"
mv "$out/__spa-fallback.html" "$out/404.html"
