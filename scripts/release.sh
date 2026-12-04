#!/bin/sh
# Releases the packages at a version: sets it in each package, checks
# everything, commits, tags vVERSION and pushes the commit and tag together.
#
#   pnpm release 0.2.0            release 0.2.0
#   pnpm release 0.2.0 --no-push  do all but the push, to push by hand
#
# It starts from main, clean and level with origin. If the packages are
# already at the version, there is nothing to commit, and it only tags.
# Pushing main makes the publish workflow publish the new version to GitHub
# Packages; the tag is what a Git dependency pins to, such as
# github:tcsavage/semaphore#v0.2.0&path:/packages/tokens.
set -eu

usage() {
  echo "usage: pnpm release VERSION [--no-push]" >&2
  exit 2
}

version="${1:-}"
push=yes
case "${2:-}" in
  "") ;;
  --no-push) push=no ;;
  *) usage ;;
esac
echo "$version" | grep -Eq '^[0-9]+\.[0-9]+\.[0-9]+$' ||
  { echo "release: VERSION must be MAJOR.MINOR.PATCH, such as 0.2.0" >&2; usage; }
tag="v$version"

cd "$(dirname "$0")/.."

fail() {
  echo "release: $1" >&2
  exit 1
}

[ "$(git branch --show-current)" = main ] || fail "check out main first"
[ -z "$(git status --porcelain)" ] || fail "commit or set aside your changes first"
git fetch --quiet --tags origin main
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] ||
  fail "main is not level with origin/main: pull or push first"
! git rev-parse --quiet --verify "refs/tags/$tag" >/dev/null ||
  fail "$tag already exists"

# The published packages; the apps are private and stay at 0.0.0.
for package in packages/*/package.json; do
  node -e '
    const fs = require("node:fs");
    const [file, version] = process.argv.slice(1);
    const json = JSON.parse(fs.readFileSync(file, "utf8"));
    json.version = version;
    fs.writeFileSync(file, JSON.stringify(json, null, 2) + "\n");
  ' "$package" "$version"
done

pnpm check

if [ -n "$(git status --porcelain)" ]; then
  git commit --quiet --all --message "Release $version"
  echo "Committed: Release $version"
fi
git tag --annotate "$tag" --message "Release $version"
echo "Tagged $tag"

if [ "$push" = yes ]; then
  git push --atomic origin main "$tag"
else
  echo "To publish it: git push --atomic origin main $tag"
fi
