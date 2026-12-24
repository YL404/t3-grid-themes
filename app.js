const I18N = {
  en: {
    pageTitle: "T3 Grid Themes — Dual-Mode Pixel Matrix Themes for T3 Code",
    navGallery: "Gallery",
    navInstall: "Install",
    modeDark: "Dark",
    modeLight: "Light",
    heroTitle: "Pixel matrices for T3 Code",
    heroLead:
      "18 dual-mode themes with custom night and day pixel art. Try any palette live on this page, then download ready-to-import JSON.",
    downloadTheme: (name) => `Download ${name}`,
    stageDark: "Dark",
    stageLight: "Light",
    stageSplit: "Split",
    copyJson: "Copy JSON",
    copyLink: "Share link",
    galleryHeading: "All 18 themes",
    galleryHeadingFiltered: (count) => `${count} themes`,
    familyAll: "All",
    familyViolet: "Violet",
    familyBlue: "Blue",
    familyCyan: "Cyan",
    familyGreen: "Green",
    familyWarm: "Warm",
    downloadShort: "Download",
    installHeading: "Install in T3 Code",
    installIntro:
      "Every JSON file works both as an imported client theme and as a live-reloaded local environment theme.",
    stepImportTitle: "Import a single theme",
    stepImportBody:
      "Download any JSON file, open Settings → Appearance → Create theme → Import, and choose the file.",
    stepEnvTitle: "Install to your environment folder",
    stepEnvBody:
      "Save one or all files into ~/.t3/userdata/themes/ to load them automatically on desktop and local web.",
    cliAll: "All 18 themes",
    cliCurrent: (name) => `Only ${name}`,
    copyCommand: "Copy command",
    copied: "Copied",
    bundleDownload: (count) => `Download all ${count} themes (.zip)`,
    bundleMeta: (kb, count) => `${kb} KB · ${count} JSON files`,
    toastJsonCopied: (name) => `Copied ${name} JSON`,
    toastLinkCopied: "Copied shareable theme link",
    toastCmdCopied: "Copied install command",
    toastError: "Could not copy to clipboard. Select and copy manually.",
    winWorkspace: "t3-code",
    winThreads: [
      { title: "Grid theme palette tuning", sub: "main · just now" },
      { title: "Pixel matrix backdrop CSS", sub: "feat/grid · 14m" },
      { title: "Contrast check (61 roles)", sub: "verify · 1h" },
    ],
    winUserMsg: "Switch the pixel matrix to daylight mode and verify all 61 color roles pass AA contrast.",
    winAssistantText:
      "Updated both dark and light palettes. Contrast passes 4.5:1 across text, surfaces, and focus states.",
    winComposer: "Ask T3 Code to refine a palette...",
    winSend: "Send",
  },
  zh: {
    pageTitle: "T3 Grid Themes — T3 Code 双模式像素矩阵主题集",
    navGallery: "主题画廊",
    navInstall: "安装方式",
    modeDark: "夜色",
    modeLight: "白昼",
    heroTitle: "T3 Code 像素矩阵主题",
    heroLead: "18 套日夜双模式主题，均配手工像素画卷与 61 色校准。点击即刻全站试穿并下载 JSON。",
    downloadTheme: (name) => `下载 ${name}`,
    stageDark: "夜色",
    stageLight: "白昼",
    stageSplit: "日夜对比",
    copyJson: "复制 JSON",
    copyLink: "复制直达链接",
    galleryHeading: "全部 18 套主题",
    galleryHeadingFiltered: (count) => `当前色系 · ${count} 套`,
    familyAll: "全部",
    familyViolet: "紫",
    familyBlue: "蓝",
    familyCyan: "青",
    familyGreen: "绿",
    familyWarm: "暖",
    downloadShort: "下载",
    installHeading: "安装到 T3 Code",
    installIntro: "每份 JSON 同时兼容客户端手动导入与本地环境主题热加载，无需转换格式。",
    stepImportTitle: "客户端导入单套主题",
    stepImportBody: "下载任意 .json 文件，在 T3 Code 打开 Settings → Appearance → Create theme → Import 导入即可。",
    stepEnvTitle: "放入本地主题目录（推荐装全套）",
    stepEnvBody: "将文件保存到 ~/.t3/userdata/themes/，桌面端与本地 Web 约 1 秒自动热加载。",
    cliAll: "全部 18 套",
    cliCurrent: (name) => `仅 ${name}`,
    copyCommand: "复制命令",
    copied: "已复制",
    bundleDownload: (count) => `打包下载全部 ${count} 套 (.zip)`,
    bundleMeta: (kb, count) => `${kb} KB · 内含 ${count} 份 JSON`,
    toastJsonCopied: (name) => `已复制 ${name} 的 JSON`,
    toastLinkCopied: "已复制该主题的直达链接",
    toastCmdCopied: "已复制安装命令",
    toastError: "无法写入剪贴板，请手动选中复制。",
    winWorkspace: "t3-code",
    winThreads: [
      { title: "Grid 主题日夜配色校准", sub: "main · 刚刚" },
      { title: "像素点阵画卷与柔焦侧栏", sub: "feat/grid · 14 分钟前" },
      { title: "61 色对比度自动校验", sub: "verify · 1 小时前" },
    ],
    winUserMsg: "把像素矩阵切到白昼画卷，并确认全部 61 个颜色角色满足 AA 对比度。",
    winAssistantText: "已更新日夜双模式配色，正文、界面表层与焦点态均通过 4.5:1 对比度检查。",
    winComposer: "让 T3 Code 微调当前主题配色...",
    winSend: "发送",
  },
};

const state = {
  manifest: null,
  themes: [],
  activeId: null,
  mode: "dark", // "dark" | "light"
  stageView: "dark", // "dark" | "light" | "split"
  splitPos: 50,
  family: "all",
  cliScope: "all", // "all" | "current"
  lang: detectInitialLang(),
};

const jsonCache = new Map();
let toastTimer = null;

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang === "zh" || urlLang === "en") return urlLang;
  const saved = localStorage.getItem("t3-grid-lang");
  if (saved === "zh" || saved === "en") return saved;
  return navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

function t(key, ...args) {
  const entry = I18N[state.lang][key];
  return typeof entry === "function" ? entry(...args) : entry;
}

function getActiveTheme() {
  return state.themes.find((item) => item.id === state.activeId) || state.themes[0];
}

function formatKB(bytes) {
  return `${Math.round(bytes / 1024)} KB`;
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

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    showToast(t("toastError"));
  }
}

function applyLivingTheme(theme, mode) {
  const m = theme.modes[mode];
  const c = m.colors;
  const root = document.documentElement;

  root.classList.toggle("dark", mode === "dark");
  root.style.setProperty("--bg", c.canvas);
  root.style.setProperty("--surface", c.surface || c.canvas);
  root.style.setProperty("--surface-raised", c.surfaceRaised || c.surface || c.canvas);
  root.style.setProperty("--text", c.text);
  root.style.setProperty("--text-muted", c.textMuted);
  root.style.setProperty("--border", c.border);
  root.style.setProperty("--accent", c.accent);
  root.style.setProperty("--accent-fg", c.accentForeground);
  root.style.setProperty("--backdrop-bg", m.bg || c.canvas);
  root.style.setProperty("--backdrop-grid", m.grid || "none");
  root.style.setProperty("--backdrop-art", `url("./${m.art}")`);

  // Keep backdrop luminous while guaranteeing WCAG AA text legibility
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
  el.style.setProperty("--w-sidebar-active", c.sidebarRowActive || c.surfaceRaised || c.surface);
  el.style.setProperty("--w-sidebar-border", c.sidebarBorder || c.border);
  el.style.setProperty("--w-art", `url("./${m.art}")`);
  el.style.setProperty("--w-blur", `url("./${m.blur}")`);
  el.style.setProperty("--w-grid", m.grid || "none");
  el.style.setProperty("--w-side-veil", m.sideVeil || "none");
}

function buildT3WindowMarkup(theme, mode) {
  const c = theme.modes[mode].colors;
  const threads = t("winThreads");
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
          <div class="t3-win-thread ${idx === 0 ? "is-active" : ""}">
            <span class="t3-win-thread__name">${row.title}</span>
            <span class="t3-win-thread__sub">${row.sub}</span>
          </div>`,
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
        <div class="t3-win-user">${t("winUserMsg")}</div>
        <div class="t3-win-assistant">
          <p>${t("winAssistantText")}</p>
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
  const stage = document.getElementById("t3-stage");
  const viewport = document.getElementById("stage-viewport");
  const winBase = document.getElementById("window-base");
  const winLight = document.getElementById("window-light");
  const splitHandle = document.getElementById("split-handle");

  const isSplit = state.stageView === "split";
  stage.dataset.view = isSplit ? "split" : "single";
  splitHandle.hidden = !isSplit;
  viewport.style.setProperty("--split-pos", `${state.splitPos}%`);

  const baseMode = isSplit ? "dark" : state.mode;
  applyWindowVars(winBase, theme, baseMode);
  winBase.innerHTML = buildT3WindowMarkup(theme, baseMode);

  if (isSplit) {
    applyWindowVars(winLight, theme, "light");
    winLight.innerHTML = buildT3WindowMarkup(theme, "light");
  }

  document.getElementById("stage-theme-title").textContent = theme.name;

  // Update stage segmented controls
  document.querySelectorAll("[data-stage-view]").forEach((btn) => {
    const val = btn.dataset.stageView;
    const pressed = isSplit ? val === "split" : val === state.mode;
    btn.setAttribute("aria-pressed", String(pressed));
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
          title="${theme.name}"
          data-theme-pick="${theme.id}"
          style="--dot-bg:${m.canvas}; --dot-accent:${m.accent};"
        ></button>
      `;
    })
    .join("");
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  const filtered =
    state.family === "all"
      ? state.themes
      : state.themes.filter((item) => item.family === state.family);

  const heading = document.querySelector("#gallery .section-heading");
  heading.textContent =
    state.family === "all" ? t("galleryHeading") : t("galleryHeadingFiltered", filtered.length);

  grid.innerHTML = filtered
    .map((theme) => {
      const m = theme.modes[state.mode];
      const c = m.colors;
      const isActive = theme.id === state.activeId;
      const desc = theme.description[state.lang] || theme.description.en;

      return `
        <article class="theme-plate ${isActive ? "is-active" : ""}">
          <button
            type="button"
            class="theme-plate__media"
            data-theme-pick="${theme.id}"
            aria-label="${theme.name}"
            style="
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
              alt="${theme.name} ${state.mode} pixel art preview"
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

          <div class="theme-plate__meta">
            <div class="theme-plate__row">
              <span class="theme-plate__name">
                ${isActive ? '<span class="theme-plate__active-dot" aria-hidden="true"></span>' : ""}
                ${theme.name}
              </span>
              <span class="theme-plate__links">
                <span class="theme-plate__size">${formatKB(theme.bytes)}</span>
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
  return `mkdir -p ~/.t3/userdata/themes && curl -fsSL ${base}/themes/${theme.filename} -o ~/.t3/userdata/themes/${theme.filename}.tmp && mv ~/.t3/userdata/themes/${theme.filename}.tmp ~/.t3/userdata/themes/${theme.filename}`;
}

function renderActiveMeta() {
  const theme = getActiveTheme();
  const heroDownload = document.getElementById("hero-download");
  heroDownload.href = `./themes/${theme.filename}`;
  heroDownload.download = theme.filename;
  heroDownload.textContent = t("downloadTheme", theme.name);

  document.getElementById("active-theme-name").textContent = theme.name;
  document.getElementById("active-theme-desc").textContent =
    theme.description[state.lang] || theme.description.en;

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
}

function renderI18nStatic() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (typeof val === "string") el.textContent = val;
  });

  document.querySelectorAll("[data-lang-option]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.langOption === state.lang));
  });

  document.querySelectorAll("[data-mode-option]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.modeOption === state.mode));
  });
}

function syncUrl() {
  const url = new URL(window.location.href);
  url.searchParams.set("theme", state.activeId);
  url.searchParams.set("mode", state.mode);
  url.searchParams.set("lang", state.lang);
  window.history.replaceState(null, "", url.toString());
}

function renderAll() {
  const theme = getActiveTheme();
  applyLivingTheme(theme, state.mode);
  renderI18nStatic();
  renderActiveMeta();
  renderStage();
  renderSwatchRail();
  renderGallery();
}

function selectTheme(id, { scrollToStage = false } = {}) {
  if (!state.themes.some((item) => item.id === id)) return;
  state.activeId = id;
  syncUrl();
  renderAll();
  if (scrollToStage) {
    document.getElementById("t3-stage").scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function setMode(nextMode) {
  if (nextMode !== "dark" && nextMode !== "light") return;
  state.mode = nextMode;
  if (state.stageView !== "split") {
    state.stageView = nextMode;
  }
  syncUrl();
  renderAll();
}

function initSplitSlider() {
  const viewport = document.getElementById("stage-viewport");
  const knob = document.getElementById("split-knob");
  let dragging = false;

  function updateFromClientX(clientX) {
    const rect = viewport.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    state.splitPos = Math.min(88, Math.max(12, Math.round(pct * 10) / 10));
    viewport.style.setProperty("--split-pos", `${state.splitPos}%`);
    knob.setAttribute("aria-valuenow", String(Math.round(state.splitPos)));
  }

  knob.addEventListener("pointerdown", (e) => {
    dragging = true;
    knob.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });

  knob.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  knob.addEventListener("pointerup", () => {
    dragging = false;
  });

  knob.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      state.splitPos = Math.max(12, state.splitPos - 5);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      state.splitPos = Math.min(88, state.splitPos + 5);
    } else {
      return;
    }
    viewport.style.setProperty("--split-pos", `${state.splitPos}%`);
    knob.setAttribute("aria-valuenow", String(Math.round(state.splitPos)));
  });
}

function bindEvents() {
  // Sticky header separation on scroll
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Global language switcher
  document.querySelectorAll("[data-lang-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.langOption;
      localStorage.setItem("t3-grid-lang", state.lang);
      syncUrl();
      renderAll();
    });
  });

  // Global Dark / Light switcher
  document.querySelectorAll("[data-mode-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setMode(btn.dataset.modeOption);
    });
  });

  // Stage view switcher (Dark / Light / Split)
  document.querySelectorAll("[data-stage-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.stageView;
      if (val === "split") {
        state.stageView = "split";
        renderStage();
      } else {
        state.stageView = val;
        setMode(val);
      }
    });
  });

  // Swatch rail & gallery clicks (event delegation)
  document.getElementById("swatch-rail").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-theme-pick]");
    if (btn) selectTheme(btn.dataset.themePick);
  });

  document.getElementById("gallery-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-theme-pick]");
    if (btn) selectTheme(btn.dataset.themePick);
  });

  // Color family tabs
  document.getElementById("family-tabs").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-family]");
    if (!tab) return;
    state.family = tab.dataset.family;
    document.querySelectorAll("#family-tabs .family-tab").forEach((el) => {
      el.setAttribute("aria-selected", String(el === tab));
    });
    renderGallery();
  });

  // Copy active theme JSON
  document.getElementById("copy-active-json").addEventListener("click", async () => {
    const theme = getActiveTheme();
    if (!jsonCache.has(theme.filename)) {
      const res = await fetch(`./themes/${theme.filename}`);
      jsonCache.set(theme.filename, await res.text());
    }
    await copyText(jsonCache.get(theme.filename), t("toastJsonCopied", theme.name));
  });

  // Copy shareable link
  document.getElementById("copy-active-link").addEventListener("click", () => {
    syncUrl();
    copyText(window.location.href, t("toastLinkCopied"));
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
  document.getElementById("copy-cli").addEventListener("click", () => {
    copyText(getCliCommand(), t("toastCmdCopied"));
  });

  initSplitSlider();
}

async function boot() {
  const res = await fetch("./data/themes.json");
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
    state.stageView = urlMode;
  }

  bindEvents();
  renderAll();
}

boot();
