#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TIMELINE_DIR="$ROOT_DIR/timeline/main"
TARGET_DIR="$ROOT_DIR/tv-injector"

echo "==> Creating repo at $TARGET_DIR"
mkdir -p "$TARGET_DIR"
cd "$TARGET_DIR"

if ! command -v git >/dev/null 2>&1; then
  echo "ERROR: git not found on PATH" >&2
  exit 1
fi

if [ ! -d ".git" ]; then
  if git init -b main >/dev/null 2>&1; then
    :
  else
    git init
    git checkout -b main
  fi
fi

shopt -s dotglob nullglob
snapshots=( "$TIMELINE_DIR"/* )
IFS=$'\n' snapshots=( $(printf '%s\n' "${snapshots[@]}" | sort) )
unset IFS

commit_idx=0
for snap in "${snapshots[@]}"; do
  [ -d "$snap" ] || continue
  msg_file="$snap/commit.msg"
  [ -f "$msg_file" ] || { echo "WARNING: missing commit.msg in $snap, skipping"; continue; }
  msg="$(cat "$msg_file")"

  echo "==> Committing snapshot: $(basename "$snap")"
  find "$TARGET_DIR" -mindepth 1 -maxdepth 1 ! -name ".git" -exec rm -rf {} +

  rsync -a --delete "$snap/" "$TARGET_DIR/"

  git add -A
  GIT_AUTHOR_DATE="$(date -u -d "@$(( $(date +%s) - ( ${#snapshots[@]} - commit_idx ) * 60 ))" +"%Y-%m-%dT%H:%M:%SZ")" \
  GIT_COMMITTER_DATE="$GIT_AUTHOR_DATE" \
  git commit -m "$msg"

  commit_idx=$((commit_idx+1))
done

echo "==> Done."
echo "Tip: cd \"$TARGET_DIR\" && git log --oneline --graph --decorate"
