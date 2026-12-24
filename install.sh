#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${T3_GRID_BASE_URL:-https://yl404.github.io/t3-grid-themes/themes}"
TARGET_DIR="${T3_THEMES_DIR:-$HOME/.t3/userdata/themes}"

ALL_THEMES=(
  "10-catppuccin-mocha-grid"
  "11-lilac-soft-grid"
  "20-dark-visual-studio-grid"
  "21-neutral-slate-grid"
  "22-inkstone-xuanmo-grid"
  "24-inkstone-canghai-grid"
  "30-misty-teal-grid"
  "31-abyss-grid"
  "41-vitesse-grid"
  "42-vitesse-emerald-grid"
  "43-aurora-grid"
  "44-verdant-soft-grid"
  "45-fields-of-the-shire-grid"
  "46-moss-grid"
  "51-gruvbox-grid"
  "52-flexoki-grid"
  "53-redshift-grid"
  "54-ember-grid"
)

mkdir -p "$TARGET_DIR"

if [ "$#" -gt 0 ]; then
  TARGETS=("$@")
else
  TARGETS=("${ALL_THEMES[@]}")
fi

count=0
for raw in "${TARGETS[@]}"; do
  id="${raw%.json}"
  url="$BASE_URL/$id.json"
  dest="$TARGET_DIR/$id.json"
  tmp="$dest.tmp.$$"
  if curl -fsSL "$url" -o "$tmp"; then
    mv "$tmp" "$dest"
    count=$((count + 1))
    printf 'Installed %s -> %s\n' "$id" "$dest"
  else
    rm -f "$tmp"
    printf 'Failed to download %s (%s)\n' "$id" "$url" >&2
    exit 1
  fi
done

printf '\nDone. %d theme(s) installed to %s.\n' "$count" "$TARGET_DIR"
printf 'Open T3 Code -> Settings -> Appearance to pick your theme.\n'
