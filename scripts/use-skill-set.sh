#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
SKILLS_SRC="$REPO_ROOT/.agents/skills"

MODE="copy"
DRY_RUN=0
FORCE=0
TARGET_DIR=""
ITEMS=()

print_usage() {
  cat <<'EOF'
Usage:
  use-skill-set.sh [options] <preset|+addon|skill-name>... [target-project-dir]

Options:
  --link       Create symlinks (ln -s) instead of copying files (saves disk space)
  --copy       Copy skill directories into target project (default)
  --force      Overwrite existing skill directories/symlinks in target
  --dry-run    Show what would be installed without modifying files
  --list       List available presets and add-ons
  -h, --help   Show this help message

Examples:
  ./scripts/use-skill-set.sh --list
  ./scripts/use-skill-set.sh web-ui +thai ~/Desktop/my-app
  ./scripts/use-skill-set.sh 3d-lab +ui-kit +thai --link ~/Desktop/virtual-bar
EOF
}

print_list() {
  cat <<'EOF'
Presets:
  web-ui              design-library ui-ux-pro-max unslop-ui deslop
  3d-lab              viz-3d-and-mechanical threejs-fundamentals threejs-animation threejs-shaders assets-and-resources
  scrollytelling      build-threejs-scroll-worlds threejs-fundamentals gsap-core gsap-scrolltrigger
  slides-diagrams     slides architecture-diagram diagram-design unslop-ui
  interactive-course  interactive-learning-router lesson-architecture ui-elements-and-design-system assets-and-resources
  writing-thai        thai-natural-writing unslop
  vscode-ext          vscode-extension-creator deslop unslop

Add-ons:
  +thai               thai-natural-writing
  +gsap               gsap-core gsap-scrolltrigger
  +clean              unslop-ui deslop unslop
  +design             design-library stitch-extract-design-md ui-ux-pro-max
  +ui-kit             ui-elements-and-design-system
  +algo               viz-algorithm-and-data
  +circuits           viz-circuits-and-hardware
  +network            viz-network-and-systems
  +outdoor            viz-outdoor-and-procedural
EOF
}

expand_item() {
  case "$1" in
    web-ui)             echo "design-library ui-ux-pro-max unslop-ui deslop" ;;
    3d-lab)             echo "viz-3d-and-mechanical threejs-fundamentals threejs-animation threejs-shaders assets-and-resources" ;;
    scrollytelling)     echo "build-threejs-scroll-worlds threejs-fundamentals gsap-core gsap-scrolltrigger" ;;
    slides-diagrams)    echo "slides architecture-diagram diagram-design unslop-ui" ;;
    interactive-course) echo "interactive-learning-router lesson-architecture ui-elements-and-design-system assets-and-resources" ;;
    writing-thai)       echo "thai-natural-writing unslop" ;;
    vscode-ext)         echo "vscode-extension-creator deslop unslop" ;;
    +thai)              echo "thai-natural-writing" ;;
    +gsap)              echo "gsap-core gsap-scrolltrigger" ;;
    +clean)             echo "unslop-ui deslop unslop" ;;
    +design)            echo "design-library stitch-extract-design-md ui-ux-pro-max" ;;
    +ui-kit)            echo "ui-elements-and-design-system" ;;
    +algo)              echo "viz-algorithm-and-data" ;;
    +circuits)          echo "viz-circuits-and-hardware" ;;
    +network)           echo "viz-network-and-systems" ;;
    +outdoor)           echo "viz-outdoor-and-procedural" ;;
    *)                  echo "$1" ;;
  esac
}

is_known_token() {
  case "$1" in
    web-ui|3d-lab|scrollytelling|slides-diagrams|interactive-course|writing-thai|vscode-ext|\
    +thai|+gsap|+clean|+design|+ui-kit|+algo|+circuits|+network|+outdoor)
      return 0
      ;;
    *)
      [[ -d "$SKILLS_SRC/$1" ]]
      ;;
  esac
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --link)    MODE="link"; shift ;;
    --copy)    MODE="copy"; shift ;;
    --force)   FORCE=1; shift ;;
    --dry-run) DRY_RUN=1; shift ;;
    --list)    print_list; exit 0 ;;
    -h|--help) print_usage; exit 0 ;;
    -*)
      echo "Unknown option: $1" >&2
      exit 1
      ;;
    *)
      ITEMS+=("$1")
      shift
      ;;
  esac
done

if [[ ${#ITEMS[@]} -eq 0 ]]; then
  print_usage
  exit 1
fi

# Treat the last argument as target directory if it is not a known preset/addon/skill.
LAST_IDX=$((${#ITEMS[@]} - 1))
LAST_ARG="${ITEMS[$LAST_IDX]}"
if ! is_known_token "$LAST_ARG"; then
  TARGET_DIR="$LAST_ARG"
  unset 'ITEMS[$LAST_IDX]'
fi

if [[ ${#ITEMS[@]} -eq 0 ]]; then
  echo "Error: No preset, add-on, or skill specified." >&2
  exit 1
fi

if [[ -z "$TARGET_DIR" ]]; then
  TARGET_DIR="$(pwd)"
fi

# Resolve absolute target path without modifying disk during --dry-run.
if [[ -d "$TARGET_DIR" ]]; then
  TARGET_ABS="$(cd "$TARGET_DIR" && pwd)"
elif [[ $DRY_RUN -eq 1 ]]; then
  TARGET_ABS="$TARGET_DIR"
else
  mkdir -p "$TARGET_DIR"
  TARGET_ABS="$(cd "$TARGET_DIR" && pwd)"
fi
DEST_ROOT="$TARGET_ABS/.agents/skills"

if [[ "$TARGET_ABS" == "$REPO_ROOT" ]]; then
  echo "Error: Target directory is already the source repository ($REPO_ROOT)." >&2
  exit 1
fi

SELECTED=()
contains_skill() {
  local needle="$1"
  local existing
  for existing in "${SELECTED[@]:-}"; do
    if [[ "$existing" == "$needle" ]]; then
      return 0
    fi
  done
  return 1
}

for token in "${ITEMS[@]}"; do
  for skill in $(expand_item "$token"); do
    if [[ ! -d "$SKILLS_SRC/$skill" ]]; then
      echo "Error: Unknown preset or skill '$skill'" >&2
      exit 1
    fi
    if ! contains_skill "$skill"; then
      SELECTED+=("$skill")
    fi
  done
done

echo "Mode:   $MODE"
echo "Target: $DEST_ROOT"
echo "Skills (${#SELECTED[@]}): ${SELECTED[*]}"
echo

if [[ $DRY_RUN -eq 1 ]]; then
  echo "[dry-run] No files modified."
  exit 0
fi

mkdir -p "$DEST_ROOT"

for skill in "${SELECTED[@]}"; do
  src="$SKILLS_SRC/$skill"
  dst="$DEST_ROOT/$skill"

  if [[ -e "$dst" || -L "$dst" ]]; then
    if [[ $FORCE -eq 1 ]]; then
      rm -rf "$dst"
    else
      echo "skip  $skill (already exists; pass --force to replace)"
      continue
    fi
  fi

  if [[ "$MODE" == "link" ]]; then
    ln -s "$src" "$dst"
    echo "link  $skill -> $src"
  else
    cp -R "$src" "$dst"
    echo "copy  $skill"
  fi
done
