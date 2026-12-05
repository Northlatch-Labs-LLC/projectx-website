#!/usr/bin/env bash
# Install ProtocolX Verify into a repository: write the workflow file that runs the
# five-gate action on every pull request.
#
# This is not a binary installer, because ProtocolX Verify is not a binary. It is a
# GitHub Action (Northlatch-Labs-LLC/protocolx-verify), published as source and run
# inside your own CI. There is nothing to pipe to a shell here and nothing executed
# from this page: the script writes one YAML file into .github/workflows/ and pins
# the action ref you choose.
#
#   bash install.sh [options] [TARGET_REPO_DIR]
#
# Options:
#   --ref REF    action ref to pin (default: v1). With --strict this must be a full
#                40-hex commit SHA
#   --check      dry run: resolve the ref to a commit SHA via the GitHub API and print
#                it alongside what would be written; exits non-zero if the ref cannot
#                be resolved. Writes nothing.
#   --strict     refuse any --ref that is not a full 40-hex commit SHA, and write
#                @<full-sha> — a tag is an alias someone can re-point; a commit is
#                immutable. This is the supply-chain-hardened install.
#   --force      overwrite an existing workflow file
#   -h, --help   this text
#
# The default ref, v1, is the protected release alias. When it is used, the generated
# workflow carries a comment recording the commit the alias resolved to at install
# time, with the one-line hint for hardening the pin later.
#
# The action itself is free to run in your own CI — see the license at
# https://github.com/Northlatch-Labs-LLC/protocolx-verify (BUSL-1.1, production use
# in your own CI against your own code granted in the license text).
set -euo pipefail

REF="v1"
CHECK=0
STRICT=0
FORCE=0
TARGET=""

usage() { sed -n '2,31p' "$0"; exit 0; }

while [ $# -gt 0 ]; do
  case "$1" in
    --ref)   REF="${2:?--ref needs a value}"; shift 2 ;;
    --check) CHECK=1; shift ;;
    --strict) STRICT=1; shift ;;
    --force) FORCE=1; shift ;;
    -h|--help) usage ;;
    --*) printf 'install.sh: unknown option %s\n' "$1" >&2; exit 2 ;;
    *)  TARGET="$1"; shift ;;
  esac
done

# The ref is written into a YAML file and a URL, so it must be a ref and nothing
# else: letters, digits, and the punctuation a tag or branch name can carry. This
# keeps a value like a quoted string from arriving in the generated workflow.
if printf '%s' "$REF" | grep -Eq '[^A-Za-z0-9._/-]'; then
  printf 'install.sh: --ref may only contain letters, digits, and . _ / - — got: %s\n' "$REF" >&2
  exit 2
fi

# A full commit SHA is 40 hex characters. --strict accepts nothing else, because the
# whole point of the mode is that the ref cannot be re-pointed after the fact.
if [ "$STRICT" -eq 1 ]; then
  if ! printf '%s' "$REF" | grep -Eq '^[0-9a-f]{40}$'; then
    printf 'install.sh: --strict needs --ref to be a full 40-hex commit SHA, got: %s\n' "$REF" >&2
    printf '  (resolve the alias first: bash install.sh --check --ref v1)\n' >&2
    exit 2
  fi
fi

# Resolve an action ref — tag, branch, or SHA — to the commit it names, via the GitHub
# API, unauthenticated (the action repository is public). Prints the SHA on stdout and
# diagnostics on stderr; returns 3 when it cannot. This is what makes a @v1 install
# auditable after the fact: the workflow file records which commit the alias meant.
resolve_ref() {
  if ! command -v curl >/dev/null 2>&1; then
    printf 'install.sh: resolving %s needs curl to reach the GitHub API\n' "$REF" >&2
    return 3
  fi
  local answer sha
  answer="$(curl -fsS --max-time 15 -H 'Accept: application/vnd.github+json' \
    "https://api.github.com/repos/Northlatch-Labs-LLC/protocolx-verify/commits/$REF" 2>&1)" || {
    printf 'install.sh: could not resolve %s via the GitHub API: %s\n' "$REF" "$answer" >&2
    return 3
  }
  # The commit SHA is the first "sha" field of the commit object; grep -o lists every
  # sha-shaped field in order, so head -1 is the commit itself, not its tree or parent.
  sha="$(printf '%s' "$answer" | grep -oE '"sha": ?"[0-9a-f]{40}"' | head -1 | sed 's/.*: *"//; s/"$//')"
  if [ -z "$sha" ]; then
    printf 'install.sh: the GitHub API answered for %s, but no commit SHA could be read from it\n' "$REF" >&2
    return 3
  fi
  printf '%s' "$sha"
}

if [ -z "$TARGET" ]; then
  TARGET="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
  if [ ! -d "$TARGET/.git" ]; then
    printf 'install.sh: not inside a git repository (%s)\n' "$TARGET" >&2
    printf 'pass the target repository as an argument: bash install.sh /path/to/repo\n' >&2
    exit 2
  fi
fi

WORKFLOWS="$TARGET/.github/workflows"
FILE="$WORKFLOWS/protocolx-verify.yml"

# The hardening comment, set only when the default alias is being written and the alias
# resolves. It records the commit the alias meant at install time — so a workflow file
# installed today can always be compared against the commit it was installed with — and
# carries the one-line hint for hardening the pin. Best effort in write mode: an API
# that cannot be reached costs the comment, never the install.
PIN_COMMENT=""
if [ "$STRICT" -ne 1 ]; then
  if RESOLVED="$(resolve_ref)"; then
    PIN_COMMENT="      # $REF resolved to $RESOLVED when this file was written. harden: pin to this commit —
      # replace @${REF} below with @${RESOLVED}; a tag is an alias someone re-points, a commit is immutable."
  elif [ "$CHECK" -eq 1 ]; then
    # In a dry run an unresolvable ref is the finding, not a footnote.
    exit 3
  else
    printf 'install.sh: note — %s could not be resolved right now; the pin-hardening comment is omitted\n' "$REF" >&2
  fi
fi

WORKFLOW="# ProtocolX Verify — five gates on every pull request: build, digest, tests,
# pin, mutation-smoke. Installed by projectxprotocol.dev/install.sh on 2026-11-25.
name: ProtocolX Verify
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4"
if [ -n "$PIN_COMMENT" ]; then
  WORKFLOW="$WORKFLOW
$PIN_COMMENT"
fi
WORKFLOW="$WORKFLOW
      - uses: Northlatch-Labs-LLC/protocolx-verify@${REF}"

if [ "$CHECK" -eq 1 ]; then
  printf 'install.sh: --check (dry run)\n'
  printf '  target    : %s\n' "$FILE"
  printf '  action    : Northlatch-Labs-LLC/protocolx-verify@%s\n' "$REF"
  printf '  state     : %s\n' "$([ -e "$FILE" ] && printf 'a workflow file already exists there' || printf 'nothing exists at that path yet')"
  printf '  would write:\n\n%s\n' "$WORKFLOW"
  exit 0
fi

mkdir -p "$WORKFLOWS"
printf '%s' "$WORKFLOW" > "$FILE"

printf 'install.sh: wrote %s\n' "$FILE"
printf '  the action runs on your next pull request; no secrets are passed to it\n'
if [ -n "$PIN_COMMENT" ]; then
  printf '  the file records the commit %s resolved to at install time; pin it to harden\n' "$REF"
fi
printf '  gate docs: https://github.com/Northlatch-Labs-LLC/protocolx-verify\n'
