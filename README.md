# T3 Grid Themes

18 dual-mode pixel matrix themes for [T3 Code](https://t3.codes), each crafted with dedicated Dark and Light `480×270` pixel art, blurred sidebar backdrops, and 61 AA-calibrated color roles.

Live showcase: `https://yl404.github.io/t3-grid-themes/`

## Install

### Option 1 — Client Import (single theme)

1. Download any `.json` file from the showcase or [`themes/`](./themes/).
2. Open **Settings → Appearance → Create theme → Import** in T3 Code and pick the file.

### Option 2 — Local Environment Themes (all 18 themes)

```bash
curl -fsSL https://yl404.github.io/t3-grid-themes/install.sh | bash
```

Install a single theme by ID:

```bash
curl -fsSL https://yl404.github.io/t3-grid-themes/install.sh | bash -s -- 24-inkstone-canghai-grid
```

## Sync from local `~/.t3/userdata/themes/`

Whenever you add or update local `*-grid.json` themes, run:

```bash
node scripts/sync-themes.mjs
```

This copies the raw theme JSON files into `themes/`, extracts Dark/Light WebP preview assets into `assets/art/`, refreshes `data/themes.json` and `install.sh`, and rebuilds `themes/t3-grid-themes-all.zip`.
