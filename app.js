const I18N = {
  en: {
    pageTitle: "T3 Grid Themes — Dual-Mode Pixel Matrix Themes for T3 Code",
    skipToContent: "Skip to content",
    navGallery: "Gallery",
    navInstall: "Install",
    modeDark: "Dark",
    modeLight: "Light",
    langSwitchLabel: "中文",
    langSwitchAria: "Switch language to Chinese",
    heroTitle: "Pixel matrices for T3 Code",
    heroLead:
      "18 dual-mode themes with custom night and day pixel art. Preview every palette live on this page, then download ready-to-import JSON.",
    downloadTheme: (name) => `Download ${name}`,
    stageWorkspace: "Workspace",
    stageSplit: "Split",
    stageArt: "Art",
    prevTheme: "Previous theme",
    nextTheme: "Next theme",
    copyJson: "Copy JSON",
    copyLink: "Share link",
    copied: "Copied",
    keyboardHint: "Keys: Left/Right switch themes, M toggles Dark/Light, S toggles Split, A peeks art",
    galleryHeading: "All 18 themes",
    galleryHeadingFiltered: (count) => `${count} themes`,
    familyAll: "All",
    familyViolet: "Violet",
    familyBlue: "Blue",
    familyCyan: "Cyan",
    familyGreen: "Green",
    familyWarm: "Warm",
    peekLight: "Light",
    peekDark: "Dark",
    peekLabel: (name, mode) => `Preview ${name} in ${mode} mode`,
    previewInStage: "Stage",
    downloadShort: "Download",
    installHeading: "Install in T3 Code",
    installIntro:
      "Every JSON file works both as an imported client theme and as a live-reloaded local environment theme.",
    stepImportTitle: "Import a single theme",
    stepImportBody:
      "Download any JSON file, open Settings / Appearance / Create theme / Import, and choose the file.",
    stepEnvTitle: "Install to your environment folder",
    stepEnvBefore: "Save one or all files into ",
    stepEnvAfter: " to load them automatically on desktop and local web.",
    cliAll: "All 18 themes",
    cliCurrent: (name) => `Only ${name}`,
    copyCommand: "Copy command",
    bundleDownload: (count) => `Download all ${count} themes (.zip)`,
    bundleMeta: (kb, count) => `${count} JSON files, ${kb} KB`,
    toastJsonCopied: (name) => `Copied ${name} JSON`,
    toastLinkCopied: "Copied shareable theme link",
    toastCmdCopied: "Copied install command",
    toastError: "Could not copy to clipboard. Select and copy manually.",
    toastFetchJsonError: "Could not load theme JSON. Check your connection and try again.",
    loadError: "Could not load the theme catalog. Check your connection and try again.",
    retryLoad: "Try again",
    winWorkspace: "t3-code",
    winThreads: [
      {
        title: "Grid theme palette tuning",
        sub: "main, just now",
        userMsg:
          "Switch the pixel matrix to daylight mode and verify all 61 color roles pass AA contrast.",
        assistantText:
          "Updated both dark and light palettes. Text, surfaces, and focus rings pass 4.5:1 contrast.",
      },
      {
        title: "Pixel matrix backdrop CSS",
        sub: "feat/grid, 14m",
        userMsg: "Lock the 480x270 pixel art pitch to integer screen steps with a frosted sidebar veil.",
        assistantText:
          "Bound pixel-art grid pitch to viewport width and calibrated the blurred sidebar glass veil.",
      },
      {
        title: "Contrast check (61 roles)",
        sub: "verify, 1h",
        userMsg: "Audit dark and light semantic tokens across messages, code blocks, and sidebar rows.",
        assistantText:
          "All semantic roles checked across default, hover, active, and focus states in both modes.",
      },
    ],
    winComposer: "Ask T3 Code to refine a palette...",
    winSend: "Send",
  },
  zh: {
    pageTitle: "T3 Grid Themes — T3 Code 双模式像素矩阵主题集",
    skipToContent: "跳至主要内容",
    navGallery: "主题画廊",
    navInstall: "安装方式",
    modeDark: "夜色",
    modeLight: "白昼",
    langSwitchLabel: "EN",
    langSwitchAria: "切换为英文",
    heroTitle: "T3 Code 像素矩阵主题",
    heroLead: "18 套日夜双模式主题，均配手工像素画卷与 61 色校准。点击即刻全站试穿并下载 JSON。",
    downloadTheme: (name) => `下载 ${name}`,
    stageWorkspace: "工作区",
    stageSplit: "日夜分屏",
    stageArt: "纯画卷",
    prevTheme: "上一套主题",
    nextTheme: "下一套主题",
    copyJson: "复制 JSON",
    copyLink: "复制直达链接",
    copied: "已复制",
    keyboardHint: "快捷键：方向键切换主题，M 切换日夜，S 日夜分屏，A 查看纯画卷",
    galleryHeading: "全部 18 套主题",
    galleryHeadingFiltered: (count) => `当前色系（${count} 套）`,
    familyAll: "全部",
    familyViolet: "紫",
    familyBlue: "蓝",
    familyCyan: "青",
    familyGreen: "绿",
    familyWarm: "暖",
    peekLight: "白昼",
    peekDark: "夜色",
    peekLabel: (name, mode) => `预览 ${name} 的${mode}画卷`,
    previewInStage: "主舞台",
    downloadShort: "下载",
    installHeading: "安装到 T3 Code",
    installIntro: "每份 JSON 同时兼容客户端手动导入与本地环境主题热加载，无需转换格式。",
    stepImportTitle: "客户端导入单套主题",
    stepImportBody:
      "下载任意 .json 文件，在 T3 Code 打开 Settings / Appearance / Create theme / Import 导入即可。",
    stepEnvTitle: "放入本地主题目录（推荐装全套）",
    stepEnvBefore: "将文件保存到 ",
    stepEnvAfter: "，桌面端与本地 Web 约 1 秒自动热加载。",
    cliAll: "全部 18 套",
    cliCurrent: (name) => `仅 ${name}`,
    copyCommand: "复制命令",
    bundleDownload: (count) => `打包下载全部 ${count} 套 (.zip)`,
    bundleMeta: (kb, count) => `内含 ${count} 份 JSON，${kb} KB`,
    toastJsonCopied: (name) => `已复制 ${name} 的 JSON`,
    toastLinkCopied: "已复制该主题的直达链接",
    toastCmdCopied: "已复制安装命令",
    toastError: "无法写入剪贴板，请手动选中复制。",
    toastFetchJsonError: "未能读取主题 JSON，请检查网络后重试。",
    loadError: "无法加载主题清单，请检查网络后重试。",
    retryLoad: "重新加载",
    winWorkspace: "t3-code",
    winThreads: [
      {
        title: "Grid 主题日夜配色校准",
        sub: "main，刚刚",
        userMsg: "把像素矩阵切到白昼画卷，并确认全部 61 个颜色角色满足 AA 对比度。",
        assistantText: "已更新日夜双模式配色，正文、界面表层与焦点态均通过 4.5:1 对比度检查。",
      },
      {
        title: "像素点阵画卷与柔焦侧栏",
        sub: "feat/grid，14 分钟前",
        userMsg: "保持 480×270 像素网格清晰对齐，并让左侧边栏透出柔焦底图与雾面渐变。",
        assistantText: "已按视口宽度锁紧点阵步距，并校准侧栏柔焦图与雾面透明度。",
      },
      {
        title: "61 色对比度自动校验",
        sub: "verify，1 小时前",
        userMsg: "逐项检查消息气泡、代码块与侧栏选中态在夜色与白昼下的可读性。",
        assistantText: "全部语义色已完成默认、悬停、激活与焦点态校验，两套模式均达标。",
      },
    ],
    winComposer: "让 T3 Code 微调当前主题配色...",
    winSend: "发送",
  },
};

const state = {
  manifest: null,
  themes: [],
  activeId: null,
  mode: "dark", // "dark" | "light"
  stageView: "workspace", // "workspace" | "split" | "art"
  activeThread: 0,
  splitPos: 50,
  family: "all",
  cliScope: "all", // "all" | "current"
  lang: detectInitialLang(),
  platePeekIds: new Set(),
};

const jsonCache = new Map();
const copyResetTimers = new WeakMap();
let toastTimer = null;

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang === "zh" || urlLang === "en") return urlLang;
  try {
    const saved = localStorage.getItem("t3-grid-lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

function t(key, ...args) {
  const entry = I18N[state.lang][key];
  return typeof entry === "function" ? entry(...args) : entry;
}

function getActiveTheme() {
  return state.themes.find((item) => item.id === state.activeId) || state.themes[0];
}

function parseHexRgb(hex) {
  const match = typeof hex === "string" && hex.match(/^#([0-9a-f]{6})$/i);
  if (!match) return null;
  return [0, 2, 4].map((offset) => Number.parseInt(match[1].slice(offset, offset + 2), 16));
}

function parseHexLuminance(hex) {
  const rgb = parseHexRgb(hex);
  if (!rgb) return null;
  const channels = rgb.map((byte) => {
    const v = byte / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(hexA, hexB) {
  const lA = parseHexLuminance(hexA);
  const lB = parseHexLuminance(hexB);
  if (lA === null || lB === null) return 7;
  return (Math.max(lA, lB) + 0.05) / (Math.min(lA, lB) + 0.05);
}

function mixHex(hexA, hexB, weightB) {
  const a = parseHexRgb(hexA);
  const b = parseHexRgb(hexB);
  if (!a || !b) return hexA;
  const mixed = a.map((v, i) => Math.round(v * (1 - weightB) + b[i] * weightB));
  return `#${mixed.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function resolveReadableActionColor(colors) {
  const surface = colors.surface || colors.canvas;
  const passes = (hex) =>
    contrastRatio(hex, colors.canvas) >= 4.5 && contrastRatio(hex, surface) >= 4.5;
  if (passes(colors.accent)) return colors.accent;

  // Preserve the theme's accent hue by nudging lightness toward foreground text until WCAG AA passes
  for (let step = 0.08; step <= 0.64; step += 0.08) {
    const lifted = mixHex(colors.accent, colors.text, step);
    if (passes(lifted)) return lifted;
  }
  return colors.text;
}

function showToast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2200);
}

function flashButtonCopied(button) {
  if (!button) return;
  const prevTimer = copyResetTimers.get(button);
  if (prevTimer) clearTimeout(prevTimer);
  if (!button.dataset.idleLabel) {
    button.dataset.idleLabel = button.textContent;
  }
  button.textContent = t("copied");
  const timer = setTimeout(() => {
    const key = button.dataset.i18n;
    button.textContent = key ? t(key) : button.dataset.idleLabel;
    delete button.dataset.idleLabel;
  }, 1800);
  copyResetTimers.set(button, timer);
}

async function copyText(text, successMsg, triggerBtn = null) {
  try {
    await navigator.clipboard.writeText(text);
    flashButtonCopied(triggerBtn);
    showToast(successMsg);
  } catch {
    showToast(t("toastError"));
  }
}

function applyLivingTheme(theme, mode) {
  const m = theme.modes[mode];
  const c = m.colors;
  const root = document.documentElement;
  const sidebarColor = c.sidebar || c.surface || c.canvas;

  root.classList.toggle("dark", mode === "dark");
  root.style.setProperty("--bg", c.canvas);
  root.style.setProperty("--surface", c.surface || c.canvas);
  root.style.setProperty("--surface-raised", c.surfaceRaised || c.surface || c.canvas);
  root.style.setProperty("--text", c.text);
  root.style.setProperty("--text-muted", c.textMuted);
  root.style.setProperty("--border", c.border);
  root.style.setProperty("--accent", c.accent);
  root.style.setProperty("--accent-fg", c.accentForeground);
  root.style.setProperty("--action-fg", resolveReadableActionColor(c));

  // Native T3 theme CSS variable contracts required by sideVeil / bg
  root.style.setProperty("--app-theme-sidebar", sidebarColor);
  root.style.setProperty("--app-theme-canvas", c.canvas);
  root.style.setProperty("--app-theme-muted", c.surface || c.canvas);
  root.style.setProperty("--glass-opacity", "72%");

  root.style.setProperty("--backdrop-bg", m.bg || c.canvas);
  root.style.setProperty("--backdrop-grid", m.grid || "none");
  root.style.setProperty("--backdrop-art", `url("./${m.art}")`);

  const topStop = mode === "dark" ? "50%" : "58%";
  const midStop = mode === "dark" ? "82%" : "86%";
  const solidStop = mode === "dark" ? "94%" : "96%";
  root.style.setProperty("--veil-top", `color-mix(in srgb, ${c.canvas} ${topStop}, transparent)`);
  root.style.setProperty("--veil-mid", `color-mix(in srgb, ${c.canvas} ${midStop}, transparent)`);
  root.style.setProperty(
    "--veil-solid",
    `color-mix(in srgb, ${c.canvas} ${solidStop}, transparent)`,
  );
}

function applyWindowVars(el, theme, mode) {
  const m = theme.modes[mode];
  const c = m.colors;
  const sidebarColor = c.sidebar || c.surface || c.canvas;

  // Bind T3 internal vars locally so Dark and Light split layers resolve independently
  el.style.setProperty("--app-theme-sidebar", sidebarColor);
  el.style.setProperty("--app-theme-canvas", c.canvas);
  el.style.setProperty("--app-theme-muted", c.surface || c.canvas);
  el.style.setProperty("--glass-opacity", "72%");

  el.style.setProperty("--w-bg", m.bg || c.canvas);
  el.style.setProperty("--w-canvas", c.canvas);
  el.style.setProperty("--w-surface", c.surface || c.canvas);
  el.style.setProperty("--w-text", c.text);
  el.style.setProperty("--w-text-muted", c.textMuted);
  el.style.setProperty("--w-border", c.border);
  el.style.setProperty("--w-accent", c.accent);
  el.style.setProperty("--w-accent-fg", c.accentForeground);
  el.style.setProperty("--w-update", c.update || c.accent);
  el.style.setProperty("--w-message-surface", c.messageSurface || c.surface);
  el.style.setProperty("--w-message-fg", c.messageForeground || c.text);
  el.style.setProperty("--w-code-bg", c.codeBackground || c.surface);
  el.style.setProperty("--w-code-fg", c.codeForeground || c.text);
  el.style.setProperty("--w-sidebar-fg", c.sidebarForeground || c.text);
  el.style.setProperty("--w-sidebar-muted", c.sidebarMutedForeground || c.textMuted);
  el.style.setProperty("--w-sidebar-hover", c.sidebarRowHover || c.surfaceRaised || c.surface);
  el.style.setProperty("--w-sidebar-active", c.sidebarRowActive || c.surfaceRaised || c.surface);
  el.style.setProperty("--w-sidebar-border", c.sidebarBorder || c.border);
  el.style.setProperty("--w-art", `url("./${m.art}")`);
  el.style.setProperty("--w-blur", `url("./${m.blur}")`);
  el.style.setProperty("--w-grid", m.grid || "none");
  el.style.setProperty("--w-side-veil", m.sideVeil || "none");
}

function buildT3WindowMarkup(theme, mode, interactive = true) {
  const c = theme.modes[mode].colors;
  const threads = t("winThreads");
  const activeThread = threads[state.activeThread] || threads[0];
  const modeLabel = mode === "dark" ? t("modeDark") : t("modeLight");

  return `
    <div class="t3-window__art"></div>
    <div class="t3-window__grid"></div>
    <aside class="t3-win-sidebar">
      <div class="t3-win-sidebar__head">
        <span>${t("winWorkspace")}</span>
        <span class="t3-win-sidebar__badge">${modeLabel}</span>
      </div>
      <div class="t3-win-threads">
        ${threads
          .map(
            (row, idx) => `
          <button
            type="button"
            class="t3-win-thread ${idx === state.activeThread ? "is-active" : ""}"
            ${interactive ? `data-thread-pick="${idx}"` : 'tabindex="-1" aria-hidden="true"'}
            aria-pressed="${idx === state.activeThread}"
          >
            <span class="t3-win-thread__name">${row.title}</span>
            <span class="t3-win-thread__sub">${row.sub}</span>
          </button>`,
          )
          .join("")}
      </div>
      <div class="t3-win-sidebar__swatches">
        <span>${c.accent}</span>
        <span class="t3-win-palette-dots">
          <i style="background:${c.canvas}"></i>
          <i style="background:${c.surface}"></i>
          <i style="background:${c.accent}"></i>
        </span>
      </div>
    </aside>
    <div class="t3-win-main">
      <div class="t3-win-messages">
        <div class="t3-win-user">${activeThread.userMsg}</div>
        <div class="t3-win-assistant">
          <p>${activeThread.assistantText}</p>
          <pre class="t3-win-code"><span class="tok-muted">// ${theme.filename}</span>
<span class="tok-accent">"appearance"</span>: <span class="tok-update">"${mode}"</span>,
<span class="tok-accent">"canvas"</span>:     <span class="tok-update">"${c.canvas}"</span>,
<span class="tok-accent">"accent"</span>:     <span class="tok-update">"${c.accent}"</span></pre>
        </div>
      </div>
      <div class="t3-win-composer">
        <span class="t3-win-composer__prompt">${t("winComposer")}</span>
        <span class="t3-win-composer__send">${t("winSend")}</span>
      </div>
    </div>
  `;
}

function renderStage() {
  const theme = getActiveTheme();
  if (!theme) return;
  const stage = document.getElementById("t3-stage");
  const viewport = document.getElementById("stage-viewport");
  const winBase = document.getElementById("window-base");
  const winLight = document.getElementById("window-light");
  const splitHandle = document.getElementById("split-handle");
  const splitTagDark = document.getElementById("split-tag-dark");
  const splitTagLight = document.getElementById("split-tag-light");

  const isSplit = state.stageView === "split";
  stage.dataset.view = state.stageView;
  splitHandle.hidden = !isSplit;
  splitTagDark.hidden = !isSplit;
  splitTagLight.hidden = !isSplit;
  viewport.style.setProperty("--split-pos", `${state.splitPos}%`);

  const baseMode = isSplit ? "dark" : state.mode;
  applyWindowVars(winBase, theme, baseMode);
  winBase.innerHTML = buildT3WindowMarkup(theme, baseMode, !isSplit);

  if (isSplit) {
    applyWindowVars(winLight, theme, "light");
    winLight.innerHTML = buildT3WindowMarkup(theme, "light", false);
  } else {
    winLight.innerHTML = "";
  }

  document.getElementById("stage-theme-title").textContent = theme.name;

  document.querySelectorAll("[data-stage-view]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.stageView === state.stageView));
  });
}

function renderSwatchRail() {
  const container = document.getElementById("swatch-rail");
  let prevFamily = null;

  container.innerHTML = state.themes
    .map((theme) => {
      const m = theme.modes[state.mode].colors;
      const isBreak = prevFamily !== null && prevFamily !== theme.family;
      prevFamily = theme.family;
      const selected = theme.id === state.activeId;
      return `
        <button
          type="button"
          class="swatch-dot ${isBreak ? "is-family-break" : ""}"
          role="option"
          aria-selected="${selected}"
          aria-label="${theme.name}"
          tabindex="${selected ? "0" : "-1"}"
          data-theme-pick="${theme.id}"
          style="--dot-bg:${m.canvas}; --dot-accent:${m.accent};"
        ></button>
      `;
    })
    .join("");
}

function previewDockInfo(theme) {
  if (!theme) return;
  document.getElementById("active-theme-name").textContent = theme.name;
  document.getElementById("active-theme-desc").textContent =
    theme.description[state.lang] || theme.description.en;
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  const filtered =
    state.family === "all"
      ? state.themes
      : state.themes.filter((item) => item.family === state.family);

  const heading = document.getElementById("gallery-heading");
  heading.textContent =
    state.family === "all" ? t("galleryHeading") : t("galleryHeadingFiltered", filtered.length);

  const oppositeMode = state.mode === "dark" ? "light" : "dark";
  const oppositeLabel = oppositeMode === "light" ? t("peekLight") : t("peekDark");

  grid.innerHTML = filtered
    .map((theme) => {
      const isPeeking = state.platePeekIds.has(theme.id);
      const plateMode = isPeeking ? oppositeMode : state.mode;
      const m = theme.modes[plateMode];
      const c = m.colors;
      const sidebarColor = c.sidebar || c.surface || c.canvas;
      const isActive = theme.id === state.activeId;
      const desc = theme.description[state.lang] || theme.description.en;

      return `
        <article class="theme-plate ${isActive ? "is-active" : ""}">
          <div class="theme-plate__frame">
            <button
              type="button"
              class="theme-plate__media"
              data-theme-pick="${theme.id}"
              aria-label="${theme.name}"
              aria-pressed="${isActive}"
              style="
                --app-theme-sidebar:${sidebarColor};
                --app-theme-canvas:${c.canvas};
                --app-theme-muted:${c.surface || c.canvas};
                --glass-opacity:72%;
                --p-bg:${m.bg || c.canvas};
                --p-grid:${m.grid || "none"};
                --p-veil:${m.sideVeil || "none"};
                --p-blur:url('./${m.blur}');
                --p-sidebar-border:${c.sidebarBorder || c.border};
                --p-sidebar-fg:${c.sidebarForeground || c.text};
                --p-accent:${c.accent};
              "
            >
              <img
                class="theme-plate__img"
                src="./${m.art}"
                alt="${theme.name} ${plateMode} pixel art preview"
                width="480"
                height="270"
                loading="lazy"
                decoding="async"
              />
              <span class="theme-plate__grid" aria-hidden="true"></span>
              <span class="theme-plate__sidebar" aria-hidden="true">
                <span class="theme-plate__bar theme-plate__bar--accent"></span>
                <span class="theme-plate__bar theme-plate__bar--mid"></span>
                <span class="theme-plate__bar theme-plate__bar--short"></span>
              </span>
              <span class="theme-plate__swatches" aria-hidden="true">
                <i style="background:${c.canvas}"></i>
                <i style="background:${c.surface}"></i>
                <i style="background:${c.accent}"></i>
              </span>
            </button>

            <button
              type="button"
              class="theme-plate__peek"
              data-plate-peek="${theme.id}"
              aria-pressed="${isPeeking}"
              aria-label="${t("peekLabel", theme.name, oppositeLabel)}"
            >
              ${oppositeLabel}
            </button>
          </div>

          <div class="theme-plate__meta">
            <div class="theme-plate__row">
              <span class="theme-plate__name">
                ${isActive ? '<span class="theme-plate__active-dot" aria-hidden="true"></span>' : ""}
                ${theme.name}
              </span>
              <span class="theme-plate__links">
                <button
                  type="button"
                  class="text-action"
                  data-theme-stage="${theme.id}"
                >
                  ${t("previewInStage")}
                </button>
                <a
                  href="./themes/${theme.filename}"
                  download="${theme.filename}"
                  class="text-action"
                >
                  ${t("downloadShort")}
                </a>
              </span>
            </div>
            <p class="theme-plate__desc">${desc}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function getCliCommand() {
  const base = state.manifest.siteUrl;
  if (state.cliScope === "all") {
    return `curl -fsSL ${base}/install.sh | bash`;
  }
  const theme = getActiveTheme();
  return [
    "mkdir -p ~/.t3/userdata/themes && \\",
    `curl -fsSL ${base}/themes/${theme.filename} \\`,
    `  -o ~/.t3/userdata/themes/${theme.filename}.tmp && \\`,
    `mv ~/.t3/userdata/themes/${theme.filename}.tmp \\`,
    `  ~/.t3/userdata/themes/${theme.filename}`,
  ].join("\n");
}

function renderInstallSteps() {
  document.getElementById("step-import-body").textContent = t("stepImportBody");
  const envEl = document.getElementById("step-env-body");
  envEl.textContent = "";
  envEl.append(document.createTextNode(t("stepEnvBefore")));
  const code = document.createElement("code");
  code.textContent = "~/.t3/userdata/themes/";
  envEl.append(code);
  envEl.append(document.createTextNode(t("stepEnvAfter")));
}

function renderActiveMeta() {
  const theme = getActiveTheme();
  if (!theme) return;

  const heroDownload = document.getElementById("hero-download");
  heroDownload.href = `./themes/${theme.filename}`;
  heroDownload.download = theme.filename;
  heroDownload.textContent = t("downloadTheme", theme.name);

  previewDockInfo(theme);

  const cliCurrentBtn = document.getElementById("cli-scope-current");
  cliCurrentBtn.textContent = t("cliCurrent", theme.name);
  document.getElementById("cli-command").textContent = getCliCommand();

  const bundleDownload = document.getElementById("bundle-download");
  bundleDownload.textContent = t("bundleDownload", state.themes.length);
  document.getElementById("bundle-meta").textContent = t(
    "bundleMeta",
    Math.round(state.manifest.bundle.bytes / 1024),
    state.themes.length,
  );

  // Sync floating active theme bar
  document.getElementById("floating-name").textContent = theme.name;
  const floatingModeBtn = document.getElementById("floating-mode");
  floatingModeBtn.textContent = state.mode === "dark" ? t("modeLight") : t("modeDark");
  const floatingDownload = document.getElementById("floating-download");
  floatingDownload.href = `./themes/${theme.filename}`;
  floatingDownload.download = theme.filename;
}

function renderI18nStatic() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (typeof val === "string") el.textContent = val;
  });

  const langToggle = document.getElementById("lang-toggle");
  langToggle.textContent = t("langSwitchLabel");
  langToggle.setAttribute("aria-label", t("langSwitchAria"));
  langToggle.lang = state.lang === "en" ? "zh-CN" : "en";

  document.getElementById("prev-theme").setAttribute("aria-label", t("prevTheme"));
  document.getElementById("next-theme").setAttribute("aria-label", t("nextTheme"));

  document.querySelectorAll("[data-mode-option]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.modeOption === state.mode));
  });

  renderInstallSteps();
}

function syncUrl() {
  if (!state.activeId) return;
  const url = new URL(window.location.href);
  url.searchParams.set("theme", state.activeId);
  url.searchParams.set("mode", state.mode);
  url.searchParams.set("lang", state.lang);
  window.history.replaceState(null, "", url.toString());
}

function renderAll() {
  const theme = getActiveTheme();
  if (!theme) return;
  applyLivingTheme(theme, state.mode);
  renderI18nStatic();
  renderActiveMeta();
  renderStage();
  renderSwatchRail();
  renderGallery();
}

function selectTheme(id, { scrollToStage = false, focusSwatch = false } = {}) {
  if (!state.themes.some((item) => item.id === id)) return;
  state.activeId = id;
  syncUrl();
  renderAll();
  if (focusSwatch) {
    const activeBtn = document.querySelector(`#swatch-rail [data-theme-pick="${id}"]`);
    if (activeBtn) activeBtn.focus();
  }
  if (scrollToStage) {
    document.getElementById("t3-stage").scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function stepTheme(delta, opts = {}) {
  if (!state.themes.length) return;
  const currentIdx = state.themes.findIndex((item) => item.id === state.activeId);
  const nextIdx = (currentIdx + delta + state.themes.length) % state.themes.length;
  selectTheme(state.themes[nextIdx].id, opts);
}

function setMode(nextMode) {
  if (nextMode !== "dark" && nextMode !== "light") return;
  state.mode = nextMode;
  state.platePeekIds.clear();
  syncUrl();
  renderAll();
}

function setStageView(nextView) {
  if (nextView !== "workspace" && nextView !== "split" && nextView !== "art") return;
  state.stageView = nextView;
  renderStage();
}

function initSplitSlider() {
  const viewport = document.getElementById("stage-viewport");
  const knob = document.getElementById("split-knob");
  let activePointerId = null;

  function applySplit(pct) {
    state.splitPos = Math.min(88, Math.max(12, Math.round(pct * 10) / 10));
    viewport.style.setProperty("--split-pos", `${state.splitPos}%`);
    knob.setAttribute("aria-valuenow", String(Math.round(state.splitPos)));
  }

  function updateFromClientX(clientX) {
    const rect = viewport.getBoundingClientRect();
    if (!rect.width) return;
    applySplit(((clientX - rect.left) / rect.width) * 100);
  }

  function stopDrag(target) {
    if (activePointerId !== null && target && target.hasPointerCapture?.(activePointerId)) {
      try {
        target.releasePointerCapture(activePointerId);
      } catch {
        // Already released
      }
    }
    activePointerId = null;
  }

  function startDrag(e, captureTarget) {
    if (state.stageView !== "split") return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (activePointerId !== null) return;
    activePointerId = e.pointerId;
    captureTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  }

  knob.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    startDrag(e, knob);
  });

  viewport.addEventListener("pointerdown", (e) => {
    if (state.stageView !== "split") return;
    startDrag(e, viewport);
  });

  for (const target of [knob, viewport]) {
    target.addEventListener("pointermove", (e) => {
      if (activePointerId !== e.pointerId) return;
      updateFromClientX(e.clientX);
    });
    target.addEventListener("pointerup", (e) => {
      if (activePointerId === e.pointerId) stopDrag(target);
    });
    target.addEventListener("pointercancel", () => stopDrag(target));
    target.addEventListener("lostpointercapture", () => {
      activePointerId = null;
    });
  }

  window.addEventListener("blur", () => {
    activePointerId = null;
  });

  knob.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 1 : 5;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      applySplit(state.splitPos - step);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      applySplit(state.splitPos + step);
    } else if (e.key === "Home") {
      e.preventDefault();
      applySplit(12);
    } else if (e.key === "End") {
      e.preventDefault();
      applySplit(88);
    }
  });
}

function initFloatingBarObserver() {
  const stageWrap = document.getElementById("stage-wrap");
  const floatingBar = document.getElementById("floating-bar");
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      floatingBar.hidden = entry.isIntersecting;
    },
    { threshold: 0.05 },
  );
  observer.observe(stageWrap);
}

function bindEvents() {
  // Sticky header separation on scroll
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Compact single-click language toggle
  document.getElementById("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    try {
      localStorage.setItem("t3-grid-lang", state.lang);
    } catch {
      // Ignore storage access restrictions
    }
    syncUrl();
    renderAll();
  });

  // Global Dark / Light switcher
  document.querySelectorAll("[data-mode-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setMode(btn.dataset.modeOption);
    });
  });

  // Stage view switcher (Workspace / Split / Art)
  document.querySelectorAll("[data-stage-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setStageView(btn.dataset.stageView);
    });
  });

  // Interactive thread switching inside the live T3 stage
  document.getElementById("window-base").addEventListener("click", (e) => {
    const row = e.target.closest("[data-thread-pick]");
    if (!row) return;
    const idx = Number.parseInt(row.dataset.threadPick, 10);
    if (!Number.isNaN(idx) && idx !== state.activeThread) {
      state.activeThread = idx;
      renderStage();
    }
  });

  // Prev / Next theme steppers
  document.getElementById("prev-theme").addEventListener("click", () => stepTheme(-1));
  document.getElementById("next-theme").addEventListener("click", () => stepTheme(1));

  // Swatch rail clicks, hover preview, and listbox keyboard navigation
  const swatchRail = document.getElementById("swatch-rail");
  swatchRail.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-theme-pick]");
    if (btn) selectTheme(btn.dataset.themePick);
  });

  swatchRail.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    const btn = e.target.closest("[data-theme-pick]");
    if (!btn) return;
    const hovered = state.themes.find((item) => item.id === btn.dataset.themePick);
    if (hovered) previewDockInfo(hovered);
  });

  swatchRail.addEventListener("pointerleave", () => {
    previewDockInfo(getActiveTheme());
  });

  swatchRail.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepTheme(1, { focusSwatch: true });
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepTheme(-1, { focusSwatch: true });
    } else if (e.key === "Home" && state.themes.length) {
      e.preventDefault();
      selectTheme(state.themes[0].id, { focusSwatch: true });
    } else if (e.key === "End" && state.themes.length) {
      e.preventDefault();
      selectTheme(state.themes[state.themes.length - 1].id, { focusSwatch: true });
    }
  });

  // Gallery interactions: wear theme, open in stage, or peek opposite mode
  document.getElementById("gallery-grid").addEventListener("click", (e) => {
    const peekBtn = e.target.closest("[data-plate-peek]");
    if (peekBtn) {
      const id = peekBtn.dataset.platePeek;
      if (state.platePeekIds.has(id)) state.platePeekIds.delete(id);
      else state.platePeekIds.add(id);
      renderGallery();
      return;
    }

    const stageBtn = e.target.closest("[data-theme-stage]");
    if (stageBtn) {
      selectTheme(stageBtn.dataset.themeStage, { scrollToStage: true });
      return;
    }

    const pickBtn = e.target.closest("[data-theme-pick]");
    if (pickBtn) {
      selectTheme(pickBtn.dataset.themePick);
    }
  });

  // Color family tabs + ARIA tablist keyboard navigation
  const familyTabs = document.getElementById("family-tabs");
  const selectFamilyTab = (tab, moveFocus = false) => {
    state.family = tab.dataset.family;
    familyTabs.querySelectorAll(".family-tab").forEach((el) => {
      const active = el === tab;
      el.setAttribute("aria-selected", String(active));
      el.tabIndex = active ? 0 : -1;
    });
    if (moveFocus) tab.focus();
    renderGallery();
  };

  familyTabs.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-family]");
    if (tab) selectFamilyTab(tab);
  });

  familyTabs.addEventListener("keydown", (e) => {
    const tabs = [...familyTabs.querySelectorAll(".family-tab")];
    const idx = tabs.indexOf(document.activeElement);
    if (idx === -1) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectFamilyTab(tabs[(idx + 1) % tabs.length], true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectFamilyTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectFamilyTab(tabs[0], true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectFamilyTab(tabs[tabs.length - 1], true);
    }
  });

  // Copy active theme JSON
  const copyJsonBtn = document.getElementById("copy-active-json");
  copyJsonBtn.addEventListener("click", async () => {
    const theme = getActiveTheme();
    if (!theme) return;
    try {
      if (!jsonCache.has(theme.filename)) {
        const res = await fetch(`./themes/${theme.filename}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        jsonCache.set(theme.filename, await res.text());
      }
      await copyText(jsonCache.get(theme.filename), t("toastJsonCopied", theme.name), copyJsonBtn);
    } catch {
      showToast(t("toastFetchJsonError"));
    }
  });

  // Copy shareable link
  const copyLinkBtn = document.getElementById("copy-active-link");
  copyLinkBtn.addEventListener("click", () => {
    syncUrl();
    copyText(window.location.href, t("toastLinkCopied"), copyLinkBtn);
  });

  // CLI scope toggle
  document.querySelectorAll("[data-cli-scope]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cliScope = btn.dataset.cliScope;
      document.querySelectorAll("[data-cli-scope]").forEach((el) => {
        el.setAttribute("aria-pressed", String(el === btn));
      });
      document.getElementById("cli-command").textContent = getCliCommand();
    });
  });

  // Copy CLI command
  const copyCliBtn = document.getElementById("copy-cli");
  copyCliBtn.addEventListener("click", () => {
    copyText(getCliCommand(), t("toastCmdCopied"), copyCliBtn);
  });

  // Floating bar actions
  document.getElementById("floating-to-stage").addEventListener("click", () => {
    document.getElementById("t3-stage").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.getElementById("floating-mode").addEventListener("click", () => {
    setMode(state.mode === "dark" ? "light" : "dark");
  });

  document.getElementById("floating-split").addEventListener("click", () => {
    setStageView("split");
    document.getElementById("t3-stage").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Retry manifest load
  document.getElementById("load-retry").addEventListener("click", () => {
    loadManifest();
  });

  // Global keyboard shortcuts (power-user accelerators)
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) {
      return;
    }
    const role = e.target?.getAttribute?.("role");
    if (role === "slider" || role === "tab" || role === "option") return;

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepTheme(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepTheme(1);
    } else if (e.key === "m" || e.key === "M") {
      setMode(state.mode === "dark" ? "light" : "dark");
    } else if (e.key === "s" || e.key === "S") {
      setStageView(state.stageView === "split" ? "workspace" : "split");
    } else if (e.key === "a" || e.key === "A") {
      setStageView(state.stageView === "art" ? "workspace" : "art");
    }
  });

  initSplitSlider();
  initFloatingBarObserver();
}

async function loadManifest() {
  const errBox = document.getElementById("load-error");
  const errText = document.getElementById("load-error-text");
  errBox.hidden = true;

  try {
    const res = await fetch("./data/themes.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.manifest = await res.json();
    state.themes = state.manifest.themes;

    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get("theme");
    const urlMode = params.get("mode");

    state.activeId = state.themes.some((x) => x.id === urlTheme)
      ? urlTheme
      : state.manifest.defaultThemeId;
    if (urlMode === "light" || urlMode === "dark") {
      state.mode = urlMode;
    }

    renderAll();
  } catch {
    renderI18nStatic();
    errText.textContent = t("loadError");
    errBox.hidden = false;
  }
}

bindEvents();
loadManifest();
