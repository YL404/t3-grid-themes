#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SOURCE_DIR = process.env.T3_THEMES_DIR || path.join(os.homedir(), ".t3", "userdata", "themes");
const THEMES_OUT = path.join(ROOT, "themes");
const ART_OUT = path.join(ROOT, "assets", "art");
const DATA_OUT = path.join(ROOT, "data");
const REPO_URL = "https://github.com/YL404/t3-grid-themes";
const SITE_URL = "https://yl404.github.io/t3-grid-themes";

const ZH_DESCRIPTIONS = {
  "10-catppuccin-mocha-grid": "Mocha 紫雾星云与 Latte 白日画卷",
  "11-lilac-soft-grid": "淡紫藤纱夜幕与鸢尾星花",
  "20-dark-visual-studio-grid": "轨道遥测星图与精密标线",
  "21-neutral-slate-grid": "静谧海雾天际与极简石板灰",
  "22-inkstone-xuanmo-grid": "玄墨远山、水墨烟岚与朱砂印",
  "24-inkstone-canghai-grid": "苍海青瓷、卷浪微澜与朱砂印",
  "30-misty-teal-grid": "苍松雾岭与浮起的海沫青岚",
  "31-abyss-grid": "深海荧光裂谷与日光海岸涌浪",
  "41-vitesse-grid": "Vitesse 极简暗夜与纸面矩阵",
  "42-vitesse-emerald-grid": "祖母绿晶石与日光蕨叶林冠",
  "43-aurora-grid": "极地极光幕帘与北境白昼弧光",
  "44-verdant-soft-grid": "月色林隙光柱与柔和鼠尾草绿",
  "45-fields-of-the-shire-grid": "黄昏炉火微光与日光夏尔草甸",
  "46-moss-grid": "夜苔微光极光与晨露嫩芽薄雾",
  "51-gruvbox-grid": "复古余烬极光与温润羊皮纸",
  "52-flexoki-grid": "暖色与青墨在暗砚与宣纸间晕染",
  "53-redshift-grid": "赤铜红移光谱与晴空蓝移光带",
  "54-ember-grid": "火山炉火余烬与日光陶土矿雾",
};

const COLOR_ROLES_KEEP = [
  "canvas",
  "chrome",
  "toolbar",
  "toolbarForeground",
  "toolbarBorder",
  "surface",
  "surfaceRaised",
  "surfaceOverlay",
  "text",
  "textMuted",
  "border",
  "input",
  "focus",
  "accent",
  "accentForeground",
  "accentSurface",
  "accentSurfaceForeground",
  "messageSurface",
  "messageForeground",
  "messageAction",
  "messageActionForeground",
  "codeBackground",
  "codeForeground",
  "sidebar",
  "sidebarForeground",
  "sidebarMutedForeground",
  "sidebarRowHover",
  "sidebarRowActive",
  "sidebarBorder",
  "error",
  "errorSurface",
  "warning",
  "warningSurface",
  "update",
  "updateSurface",
];

function familyFromFilename(filename) {
  const num = Number.parseInt(filename.slice(0, 2), 10);
  if (num >= 10 && num < 20) return "violet";
  if (num >= 20 && num < 30) return "blue";
  if (num >= 30 && num < 40) return "cyan";
  if (num >= 40 && num < 50) return "green";
  if (num >= 50 && num < 60) return "warm";
  return "other";
}

function cleanEnglishDescription(css) {
  const firstLine = (css || "").split("\n")[0] || "";
  const raw = firstLine
    .replace(/^\/\*\s*/, "")
    .replace(/\s*\*\/$/, "")
    .trim();
  const parts = raw.split(/\s+[—–-]\s+/);
  let desc = parts.length > 1 ? parts.slice(1).join(" — ") : raw;
  desc = desc
    .replace(/^dual-mode\s+/i, "")
    .replace(/,\s*(?:480x270\s+)?pixel matrix$/i, "")
    .trim();
  if (!desc) return "Dual-mode pixel matrix theme";
  return desc.charAt(0).toUpperCase() + desc.slice(1);
}

function extractModeBlock(css, selector) {
  const idx = css.indexOf(selector);
  if (idx === -1) return "";
  const start = css.indexOf("{", idx);
  if (start === -1) return "";
  let depth = 0;
  for (let i = start; i < css.length; i += 1) {
    if (css[i] === "{") depth += 1;
    else if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) return css.slice(start + 1, i);
    }
  }
  return "";
}

function extractVar(block, varName) {
  const re = new RegExp(`${varName}\\s*:\\s*([\\s\\S]*?);(?=\\s*(?:\\n|\\r|\\}|$))`);
  const match = block.match(re);
  return match ? match[1].trim() : null;
}

function writeWebpFromDataUri(dataUri, outPath) {
  const match = dataUri && dataUri.match(/^url\((['"]?)data:image\/webp;base64,([^)'"]+)\1\)$/);
  if (!match) {
    throw new Error(`Expected WebP data URI for ${outPath}`);
  }
  const buf = Buffer.from(match[2], "base64");
  fs.writeFileSync(outPath, buf);
  return buf.length;
}

function pickColors(palette) {
  const out = {};
  for (const key of COLOR_ROLES_KEEP) {
    if (palette && typeof palette[key] === "string") {
      out[key] = palette[key];
    }
  }
  return out;
}

function main() {
  if (!fs.existsSync(SOURCE_DIR)) {
    console.error(`Source themes directory not found: ${SOURCE_DIR}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(SOURCE_DIR)
    .filter((f) => f.endsWith("-grid.json"))
    .sort();

  if (files.length === 0) {
    console.error(`No *-grid.json theme files found in ${SOURCE_DIR}`);
    process.exit(1);
  }

  fs.mkdirSync(THEMES_OUT, { recursive: true });
  fs.mkdirSync(ART_OUT, { recursive: true });
  fs.mkdirSync(DATA_OUT, { recursive: true });

  // Clean stale synced theme JSONs and art files
  for (const existing of fs.readdirSync(THEMES_OUT)) {
    if (existing.endsWith(".json") || existing.endsWith(".zip")) {
      fs.unlinkSync(path.join(THEMES_OUT, existing));
    }
  }
  for (const existing of fs.readdirSync(ART_OUT)) {
    if (existing.endsWith(".webp")) {
      fs.unlinkSync(path.join(ART_OUT, existing));
    }
  }

  const manifest = [];

  for (const filename of files) {
    const srcPath = path.join(SOURCE_DIR, filename);
    const rawText = fs.readFileSync(srcPath, "utf8");
    const theme = JSON.parse(rawText);
    const slug = filename.replace(/\.json$/, "");

    // Copy original theme JSON byte-for-byte
    fs.writeFileSync(path.join(THEMES_OUT, filename), rawText);

    const css = theme.css || "";
    const prefixMatch = css.match(/--([a-z0-9]+)-bg\b/);
    if (!prefixMatch) {
      throw new Error(`Could not detect CSS variable prefix in ${filename}`);
    }
    const p = prefixMatch[1];

    const darkBlock = extractModeBlock(css, ".dark {");
    const lightBlock = extractModeBlock(css, ":root:not(.dark) {");

    const darkArtFile = `${slug}-dark.webp`;
    const lightArtFile = `${slug}-light.webp`;
    const darkBlurFile = `${slug}-dark-blur.webp`;
    const lightBlurFile = `${slug}-light-blur.webp`;

    writeWebpFromDataUri(extractVar(darkBlock, `--${p}-art`), path.join(ART_OUT, darkArtFile));
    writeWebpFromDataUri(extractVar(lightBlock, `--${p}-art`), path.join(ART_OUT, lightArtFile));
    writeWebpFromDataUri(extractVar(darkBlock, `--${p}-blur`), path.join(ART_OUT, darkBlurFile));
    writeWebpFromDataUri(extractVar(lightBlock, `--${p}-blur`), path.join(ART_OUT, lightBlurFile));

    const enDesc = cleanEnglishDescription(css);
    const zhDesc = ZH_DESCRIPTIONS[slug] || enDesc;

    manifest.push({
      id: slug,
      filename,
      name: theme.name,
      family: familyFromFilename(filename),
      bytes: Buffer.byteLength(rawText, "utf8"),
      description: {
        en: enDesc,
        zh: zhDesc,
      },
      modes: {
        dark: {
          bg: extractVar(darkBlock, `--${p}-bg`) || theme.colors.canvas,
          grid: extractVar(darkBlock, `--${p}-grid`),
          sideVeil: extractVar(darkBlock, `--${p}-side-veil`),
          art: `assets/art/${darkArtFile}`,
          blur: `assets/art/${darkBlurFile}`,
          colors: pickColors(theme.colors),
        },
        light: {
          bg: extractVar(lightBlock, `--${p}-bg`) || theme.variants.light.canvas,
          grid: extractVar(lightBlock, `--${p}-grid`),
          sideVeil: extractVar(lightBlock, `--${p}-side-veil`),
          art: `assets/art/${lightArtFile}`,
          blur: `assets/art/${lightBlurFile}`,
          colors: pickColors(theme.variants.light),
        },
      },
    });
  }

  // Build bundle ZIP of all theme JSON files
  const zipPath = path.join(THEMES_OUT, "t3-grid-themes-all.zip");
  execFileSync("zip", ["-q", "-j", zipPath, ...files.map((f) => path.join(THEMES_OUT, f))]);
  const zipBytes = fs.statSync(zipPath).size;

  const payload = {
    generatedAt: new Date().toISOString(),
    repoUrl: REPO_URL,
    siteUrl: SITE_URL,
    defaultThemeId: "24-inkstone-canghai-grid",
    bundle: {
      filename: "t3-grid-themes-all.zip",
      path: "themes/t3-grid-themes-all.zip",
      bytes: zipBytes,
    },
    themes: manifest,
  };

  fs.writeFileSync(path.join(DATA_OUT, "themes.json"), JSON.stringify(payload, null, 2) + "\n");

  // Keep install.sh theme list in sync
  const installPath = path.join(ROOT, "install.sh");
  const listLines = files.map((f) => `  "${f.replace(/\.json$/, "")}"`).join("\n");
  const installScript = `#!/usr/bin/env bash
set -euo pipefail

BASE_URL="\${T3_GRID_BASE_URL:-${SITE_URL}/themes}"
TARGET_DIR="\${T3_THEMES_DIR:-$HOME/.t3/userdata/themes}"

ALL_THEMES=(
${listLines}
)

mkdir -p "$TARGET_DIR"

if [ "$#" -gt 0 ]; then
  TARGETS=("$@")
else
  TARGETS=("\${ALL_THEMES[@]}")
fi

count=0
for raw in "\${TARGETS[@]}"; do
  id="\${raw%.json}"
  url="$BASE_URL/$id.json"
  dest="$TARGET_DIR/$id.json"
  tmp="$dest.tmp.$$"
  if curl -fsSL "$url" -o "$tmp"; then
    mv "$tmp" "$dest"
    count=$((count + 1))
    printf 'Installed %s -> %s\\n' "$id" "$dest"
  else
    rm -f "$tmp"
    printf 'Failed to download %s (%s)\\n' "$id" "$url" >&2
    exit 1
  fi
done

printf '\\nDone. %d theme(s) installed to %s.\\n' "$count" "$TARGET_DIR"
printf 'Open T3 Code -> Settings -> Appearance to pick your theme.\\n'
`;
  fs.writeFileSync(installPath, installScript, { mode: 0o755 });

  console.log(
    `Synced ${manifest.length} themes, extracted ${manifest.length * 4} WebP assets, created ${path.relative(ROOT, zipPath)} (${Math.round(zipBytes / 1024)} KB).`,
  );
}

main();
