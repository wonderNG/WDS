// Generates llms.txt and self-contained preview pages (Foundations, Components, Export)
// directly from css/tokens.css, tokens/*.json, AGENTS.md, and docs/components/*.md.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

function readUtf8(relPath) {
  return fs.readFileSync(path.join(root, relPath), "utf8");
}

function writeUtf8(relPath, content) {
  const full = path.join(root, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function parseTokensCss(css) {
  const lightVars = new Map();
  const darkVars = new Map();
  const typePresets = [];

  const rootMatch = css.match(/:root\s*\{([\s\S]*?)\}/);
  if (rootMatch) {
    for (const m of rootMatch[1].matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
      lightVars.set(m[1], m[2].trim());
    }
  }

  const darkMatch = css.match(/:root\[data-theme="dark"\]\s*\{([\s\S]*?)\}/);
  if (darkMatch) {
    for (const m of darkMatch[1].matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
      darkVars.set(m[1], m[2].trim());
    }
  }

  for (const m of css.matchAll(/\.(type-[a-z0-9-]+)\s*\{([^}]+)\}/g)) {
    const decls = {};
    for (const d of m[2].matchAll(/([a-z-]+)\s*:\s*([^;]+);/g)) {
      decls[d[1]] = d[2].trim();
    }
    typePresets.push({ name: m[1], decls });
  }

  function resolveVar(name, mode = "light", seen = new Set()) {
    if (seen.has(name)) return "";
    seen.add(name);
    const raw = (mode === "dark" && darkVars.get(name)) || lightVars.get(name) || "";
    const ref = raw.match(/^var\((--[a-z0-9-]+)\)$/);
    return ref ? resolveVar(ref[1], mode, seen) : raw;
  }

  return { lightVars, darkVars, typePresets, resolveVar };
}

function getComponentSpecs() {
  const dir = path.join(root, "docs", "components");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((file) => {
      const content = fs.readFileSync(path.join(dir, file), "utf8");
      const lines = content.split(/\r?\n/);
      const titleLine = lines.find((l) => l.startsWith("# "));
      const title = titleLine ? titleLine.slice(2).trim() : file.replace(/\.md$/, "");
      const summaryLine = lines.find((l, idx) => idx > 0 && l.trim() && !l.startsWith("#"));
      return {
        file,
        path: `docs/components/${file}`,
        title,
        summary: summaryLine ? summaryLine.trim() : "",
      };
    });
}

function getReactExports() {
  const reactPath = path.join(root, "react", "index.tsx");
  if (!fs.existsSync(reactPath)) return [];
  const src = fs.readFileSync(reactPath, "utf8");
  const propsMap = new Map();
  for (const m of src.matchAll(/export interface ([A-Za-z0-9]+Props)\b[^{]*\{([^}]*)\}/g)) {
    const keys = [];
    for (const part of m[2].split(";")) {
      const p = part.match(/^\s*(?:"([a-z0-9-]+)"|([a-zA-Z0-9_]+))\??\s*:/);
      if (p) keys.push(p[1] || p[2]);
    }
    propsMap.set(m[1], keys);
  }
  const components = [];
  for (const m of src.matchAll(/export (?:function|const) ([A-Z][A-Za-z0-9]*)\b[\s\S]{0,180}?:\s*([A-Za-z0-9]+Props)\b/g)) {
    components.push({ name: m[1], props: propsMap.get(m[2]) || [] });
  }
  for (const m of src.matchAll(/export const ([A-Z][A-Za-z0-9]*)\s*=\s*React\.forwardRef<[^,]+,\s*([A-Za-z0-9]+Props)>/g)) {
    if (!components.some((c) => c.name === m[1])) {
      components.push({ name: m[1], props: propsMap.get(m[2]) || [] });
    }
  }
  for (const m of src.matchAll(/export (?:function|const) ([A-Z][A-Za-z0-9]*)\s*\([^)]*\)\s*(?::|\{)/g)) {
    if (!components.some((c) => c.name === m[1])) {
      components.push({ name: m[1], props: propsMap.get(`${m[1]}Props`) || [] });
    }
  }
  return components.sort((a, b) => a.name.localeCompare(b.name));
}

function buildLlmsTxt(parsed, specs, iconNames, reactExports) {
  const names = [...parsed.lightVars.keys()];
  const group = (prefix) => names.filter((n) => n.startsWith(prefix));
  const seed = parsed.lightVars.get("--ref-color-seed") || "";
  const fontBrand = parsed.lightVars.get("--font-family-brand") || "";

  const lines = [
    "# Design System",
    "",
    `> Material Design 3 visual foundation (with Untitled UI as a secondary reference). Seed: ${seed}. Brand font: ${fontBrand}. Generated from css/tokens.css and tokens/*.json.`,
    "",
    "## Core Rules (from AGENTS.md)",
    "",
    "- **Never hardcode** colors, spacing, radii, strokes, font sizes, line heights, tracking, or opacities. Always use CSS variables or `.type-*` classes from `css/tokens.css`.",
    "- **Never use `--ref-color-*` in components.** Use semantic `--color-*` roles only.",
    "- **Pair fills and text**: Always match `--color-<role>` with `--color-on-<role>` (e.g. `--color-primary` + `--color-on-primary`, `--color-secondary-container` + `--color-on-secondary-container`).",
    "- **Light & dark**: Never branch on theme inside a component; semantic `--color-*` tokens switch automatically via `:root[data-theme=\"dark\"]` and `prefers-color-scheme: dark`.",
    "- **Focus**: Always visible—ring in `--color-primary`, width `--stroke-thick`, offset `--stroke-thick`, outside the component.",
    "- **States**: Use state-layer overlays in the content color at `--state-hover`, `--state-focus`, `--state-pressed`, `--state-dragged`, and disabled tokens `--state-disabled-container` / `--state-disabled-content`.",
    "- **Icons**: Use Material Symbols Rounded. Keep icon assets local as SVGs; never fetch them at runtime or render them as ligature text. File type badges use the custom File type icon component.",
    "",
    "## Icon Catalog",
    "",
    `- The local Rounded, weight 400 registry contains ${iconNames.length} symbols listed in [icons/manifest.json](icons/manifest.json).`,
    "- React usage: `import { Icon } from \"design-system/icons\"`; styles come from `design-system/icons.css` and use tokens.",
    "- Add catalog names to the manifest and run `npm run icons:sync` to regenerate local SVGs and React exports.",
    "",
    "## React & Next.js Usage (from react/index.tsx)",
    "",
    "- **Import stylesheets once** in your root layout (`app/layout.tsx`) or global CSS, in this order:",
    "  `import \"design-system/tokens.css\";`",
    "  `import \"design-system/icons.css\";`",
    "  `import \"design-system/react/styles.css\";`",
    "- **Use exported components** from `design-system/react` and icons from `design-system/icons` instead of raw HTML, Tailwind, or custom CSS.",
    "- **Next.js App Router**: `design-system/react` is a `\"use client\"` entry point. Safe to import in Server Components for static rendering; wrap interactive usage or callback props (`onChange`, `onClick`, `on-dismiss`, `on-select`, `on-value-change`) in a Client Component.",
    "- **Prop naming**: Custom design-system props are **lowercase hyphenated** (e.g. `icon-leading`, `supporting-text`, `on-dismiss`, `action-label`, `on-value-change`, `selected-rows`), never camelCase.",
    "",
    "### Exported React Components",
    ...reactExports.map((c) =>
      c.props.length
        ? `- \`${c.name}\`: ${c.props.map((p) => `\`${p}\``).join(", ")}`
        : `- \`${c.name}\``
    ),
    "",
    "## Available CSS Tokens (from css/tokens.css)",
    "",
    "### Semantic Colors",
    group("--color-").map((n) => `\`${n}\``).join(", "),
    "",
    "### Typography Classes",
    parsed.typePresets.map((t) => `\`.${t.name}\``).join(", "),
    "",
    "### Spacing, Shape, Stroke & Elevation",
    `- Spacing: ${group("--space-").map((n) => `\`${n}\``).join(", ")}`,
    `- Shape: ${group("--shape-").map((n) => `\`${n}\``).join(", ")}`,
    `- Stroke: ${group("--stroke-").map((n) => `\`${n}\``).join(", ")}`,
    `- Elevation: ${group("--elevation-").map((n) => `\`${n}\``).join(", ")}`,
    "",
    "### Interaction State Opacities",
    group("--state-").map((n) => `\`${n}\``).join(", "),
    "",
    "### Font Primitives",
    group("--font-").map((n) => `\`${n}\``).join(", "),
    "",
    "## Documentation & Build Outputs",
    "",
    "- [AGENTS.md](AGENTS.md): Full rules for AI agents and humans building UI.",
    "- [docs/packaging.md](docs/packaging.md): Distribution, theme, icon, and license decisions.",
    "- [css/tokens.css](css/tokens.css): Generated CSS custom properties (light & dark) and `.type-*` classes.",
    "- [tokens/system.light.json](tokens/system.light.json): W3C DTCG semantic light color tokens.",
    "- [tokens/system.dark.json](tokens/system.dark.json): W3C DTCG semantic dark color tokens.",
    "- [tokens/layout.json](tokens/layout.json): W3C DTCG spacing, shape, stroke, elevation, typography, and state tokens.",
    "- [tokens/reference.json](tokens/reference.json): W3C DTCG raw tonal palettes (reference only).",
    "- [icons/manifest.json](icons/manifest.json): curated Material Symbols Rounded names.",
    "",
    "## Component Specs",
    "",
    ...specs.map((s) => `- [${s.title}](${s.path}): ${s.summary}`),
    "",
  ];

  return lines.join("\n");
}

const SHARED_CSS = `
:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);
--dis-c:color-mix(in srgb,var(--color-on-surface) calc(var(--state-disabled-container)*100%),transparent);
--dis-t:color-mix(in srgb,var(--color-on-surface) calc(var(--state-disabled-content)*100%),transparent);
--dis-o:color-mix(in srgb,var(--color-outline) calc(var(--state-disabled-container)*100%),transparent)}
html{scroll-padding-top:calc(var(--space-16) + env(safe-area-inset-top,0px))}
*,*::before,*::after{box-sizing:inherit}
body{margin:0;background:var(--color-surface);color:var(--color-on-surface);font-family:var(--font-family-brand)}
main{max-width:var(--size-page-max);margin:0 auto;padding:var(--space-6)}
.bar{display:flex;justify-content:space-between;align-items:center;gap:var(--space-4);flex-wrap:wrap;position:sticky;top:env(safe-area-inset-top,0px);z-index:10;background:var(--color-surface);padding:var(--space-3) var(--space-6);margin:calc(var(--space-6)*-1) calc(var(--space-6)*-1) 0;border-bottom:var(--stroke-thin) solid var(--color-outline-variant)}
.bar-left{display:flex;align-items:center;gap:var(--space-6);flex-wrap:wrap}
.nav{display:flex;align-items:center;gap:var(--space-1);flex-wrap:wrap}
.nav a{display:inline-flex;align-items:center;height:var(--space-8);padding:0 var(--space-3);border-radius:var(--shape-full);color:var(--color-on-surface-variant);text-decoration:none}
.nav a[aria-current="page"]{background:var(--color-secondary-container);color:var(--color-on-secondary-container)}
.toc{display:flex;flex-wrap:wrap;gap:var(--space-2);margin-top:var(--space-4)}
.toc a{display:inline-flex;align-items:center;height:var(--space-8);padding:0 var(--space-3);border-radius:var(--shape-large);border:var(--stroke-thin) solid var(--color-outline-variant);color:var(--color-on-surface-variant);text-decoration:none}
.toc a:hover{background:var(--color-surface-container);color:var(--color-on-surface)}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:10;background:var(--color-surface)}
h1,h2,h3,p{margin:0}h2{margin-top:var(--space-12)}h3{margin-top:var(--space-6)}
.note{color:var(--color-on-surface-variant);margin-top:var(--space-2);max-width:var(--size-note-max)}
.scroll{overflow-x:auto;margin-top:var(--space-4);padding:var(--space-3) var(--space-3) var(--space-3) 0}
.grid{display:grid;gap:var(--space-3) var(--space-4);align-items:center}
.cell{display:flex;align-items:center;min-height:var(--space-12)}.hd{color:var(--color-on-surface-variant)}
.ds-icon{display:inline-block;fill:currentColor;flex:none;vertical-align:middle}.ds-icon--s{width:var(--space-5);height:var(--space-5)}.ds-icon--m,.ds-icon--l{width:var(--space-6);height:var(--space-6)}
.icon-catalog{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--size-menu-min),1fr));gap:var(--space-2);margin-top:var(--space-4)}
.icon-item{display:flex;align-items:center;gap:var(--space-3);min-height:var(--space-10);border:var(--stroke-thin) solid var(--color-outline-variant);border-radius:var(--shape-medium);padding:var(--space-2) var(--space-3);color:var(--color-on-surface-variant)}
.row{display:flex;gap:var(--space-4);flex-wrap:wrap;align-items:center;margin-top:var(--space-4)}
.sl{position:relative;cursor:pointer}
.sl::before{content:"";position:absolute;inset:calc(var(--stroke-thin)*-1);border-radius:inherit;background:var(--sl);opacity:0;pointer-events:none}
.sl:hover::before,.sl.is-hover::before{opacity:var(--state-hover)}
.sl:focus-visible::before,.sl.is-focus::before,.sl:has(input:focus-visible)::before{opacity:var(--state-focus)}
.sl:active::before,.sl.is-pressed::before{opacity:var(--state-pressed)}
.sl:focus-visible,.sl.is-focus,.sl:has(input:focus-visible){outline:var(--stroke-thick) solid var(--color-primary);outline-offset:var(--stroke-thick)}
.btn{--bg:transparent;--fg:var(--color-primary);--sl:var(--color-primary);--bd:transparent;--ic:var(--space-5);display:inline-flex;align-items:center;justify-content:center;border:var(--stroke-thin) solid var(--bd);border-radius:var(--shape-full);background:var(--bg);color:var(--fg);white-space:nowrap;margin:0;gap:var(--space-2);height:var(--space-10);padding:0 var(--space-6);text-decoration:none}
.btn.s{height:var(--space-8);padding:0 var(--space-4);--ic:var(--space-4)}
.tonal{--bg:var(--color-secondary-container);--fg:var(--color-on-secondary-container);--sl:var(--color-on-secondary-container)}
.outlined.btn{--bd:var(--color-outline)}
.filled{--bg:var(--color-primary);--fg:var(--color-on-primary);--sl:var(--color-on-primary)}
.tag{--bg:var(--color-surface-container-highest);--fg:var(--color-on-surface-variant);display:inline-flex;align-items:center;gap:var(--space-1);height:var(--space-6);padding:0 var(--space-2);border-radius:var(--shape-large);background:var(--bg);color:var(--fg)}
.tag.warning{--bg:var(--color-warning-container);--fg:var(--color-on-warning-container)}
.tag.primary{--bg:var(--color-primary-container);--fg:var(--color-on-primary-container)}
.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:var(--font-size-12);line-height:var(--font-line-height-16)}
`;

const THEME_SCRIPT = `
const root=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)'),tb=document.getElementById('theme');
const dark=()=>root.dataset.theme?root.dataset.theme==='dark':mq.matches;
let explicit=new URLSearchParams(location.search).get('theme');
if(explicit!=='light'&&explicit!=='dark'){
  explicit=null;
  try{const saved=localStorage.getItem('ds-theme');if(saved==='light'||saved==='dark')explicit=saved}catch{}
}
if(explicit)root.dataset.theme=explicit;
const updateThemeLinks=()=>document.querySelectorAll('.nav a[href]').forEach(a=>{
  const url=new URL(a.href,location.href);url.searchParams.set('theme',root.dataset.theme||(mq.matches?'dark':'light'));a.href=url.href;
});
const sync=()=>{tb.textContent=dark()?'Light mode':'Dark mode';updateThemeLinks()};
tb.onclick=()=>{explicit=dark()?'light':'dark';root.dataset.theme=explicit;try{localStorage.setItem('ds-theme',explicit)}catch{}sync()};sync();
mq.addEventListener('change',()=>{if(!explicit){delete root.dataset.theme;sync()}});
addEventListener('storage',e=>{if(e.key==='ds-theme'&&(e.newValue==='light'||e.newValue==='dark')){explicit=e.newValue;root.dataset.theme=explicit;sync()}});
`;

function renderShell({ title, description, active, tokensCss, extraCss = "", svgDefs = "", bodyHtml, extraScript = "" }) {
  const navItems = [
    { id: "foundations", label: "Foundations", href: "index.html" },
    { id: "components", label: "Components", href: "components.html" },
    { id: "export", label: "Export", href: "export.html" },
    { id: "prototype", label: "Prototype", href: "prototype.html" },
  ];
  const navHtml = navItems
    .map(
      (item) =>
        `<a href="${item.href}" class="sl type-label-large"${item.id === active ? ' aria-current="page"' : ""}>${item.label}</a>`
    )
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<style>
${tokensCss}
${SHARED_CSS}
${extraCss}
</style>
</head>
<body>
${svgDefs}
<main>
<div class="bar">
  <div class="bar-left">
    <span class="type-title-large">Design System</span>
    <nav class="nav" aria-label="Primary">${navHtml}</nav>
  </div>
  <button id="theme" class="btn tonal s sl type-label-medium">Dark mode</button>
</div>
${bodyHtml}
</main>
<script>
${extraScript}
${THEME_SCRIPT}
</script>
</body>
</html>`;
}

function renderFoundations(parsed) {
  const { lightVars, typePresets, resolveVar } = parsed;
  const seed = lightVars.get("--ref-color-seed") || "";
  const brandFont = lightVars.get("--font-family-brand") || "";

  const pairRoles = [
    ["primary", "on-primary"],
    ["primary-container", "on-primary-container"],
    ["secondary", "on-secondary"],
    ["secondary-container", "on-secondary-container"],
    ["tertiary", "on-tertiary"],
    ["tertiary-container", "on-tertiary-container"],
    ["error", "on-error"],
    ["error-container", "on-error-container"],
    ["success", "on-success"],
    ["success-container", "on-success-container"],
    ["warning", "on-warning"],
    ["warning-container", "on-warning-container"],
    ["info", "on-info"],
    ["info-container", "on-info-container"],
  ];

  const pairedNames = new Set(pairRoles.flat());
  const otherColors = [...lightVars.keys()]
    .filter((k) => k.startsWith("--color-"))
    .map((k) => k.replace("--color-", ""))
    .filter((name) => !pairedNames.has(name));

  const pairCards = pairRoles
    .map(([bg, fg]) => {
      const bgVar = `--color-${bg}`;
      const fgVar = `--color-${fg}`;
      return `<div class="pair-card">
        <div class="pair-preview" style="background:var(${bgVar});color:var(${fgVar})">
          <span class="type-title-small">${bg}</span>
          <span class="type-body-small">Text in ${fg}</span>
        </div>
        <div class="pair-meta">
          <div class="mono">${bgVar} <span class="muted">(${resolveVar(bgVar, "light")} / ${resolveVar(bgVar, "dark")})</span></div>
          <div class="mono">${fgVar} <span class="muted">(${resolveVar(fgVar, "light")} / ${resolveVar(fgVar, "dark")})</span></div>
        </div>
      </div>`;
    })
    .join("");

  const surfaceCards = otherColors
    .map((name) => {
      const cssVar = `--color-${name}`;
      const ref = lightVars.get(cssVar) || "";
      const lightHex = resolveVar(cssVar, "light");
      const darkHex = resolveVar(cssVar, "dark");
      return `<div class="swatch-card">
        <div class="swatch-chip" style="background:var(${cssVar})"></div>
        <div class="swatch-meta">
          <div class="mono">${cssVar}</div>
          <div class="muted type-body-small">${lightHex} / ${darkHex}</div>
          <div class="muted mono">${escapeHtml(ref.replace(/^var\((.*)\)$/, "$1"))}</div>
        </div>
      </div>`;
    })
    .join("");

  // Group --ref-color-<palette>-<tone>
  const palettes = new Map();
  for (const [k, v] of lightVars.entries()) {
    const m = k.match(/^--ref-color-([a-z-]+)-(\d+)$/);
    if (!m) continue;
    if (!palettes.has(m[1])) palettes.set(m[1], []);
    palettes.get(m[1]).push({ tone: Number(m[2]), varName: k, hex: v });
  }

  const refPalettesHtml = [...palettes.entries()]
    .map(([palette, stops]) => {
      stops.sort((a, b) => a.tone - b.tone);
      const chips = stops
        .map(
          (s) => `<div class="ref-stop">
            <div class="ref-box" style="background:var(${s.varName})"></div>
            <span class="mono">${s.tone}</span>
            <span class="muted mono">${s.hex}</span>
          </div>`
        )
        .join("");
      return `<div class="ref-group">
        <h3 class="type-title-small">${palette}</h3>
        <div class="ref-strip">${chips}</div>
      </div>`;
    })
    .join("");

  const typeHtml = typePresets
    .map((t) => {
      const size = t.decls["font-size"]?.replace(/^var\(--font-size-(.*)\)$/, "$1px") || "";
      const lh = t.decls["font-line-height"] || t.decls["line-height"]?.replace(/^var\(--font-line-height-(.*)\)$/, "$1px") || "";
      const weight = t.decls["font-weight"]?.replace(/^var\(--font-weight-(.*)\)$/, "$1") || "";
      const track = t.decls["letter-spacing"]?.replace(/^var\(--font-tracking-(.*)\)$/, "$1") || "";
      return `<div class="type-row">
        <div class="type-meta">
          <div class="mono">.${t.name}</div>
          <div class="muted type-body-small">${size} / ${lh} · ${weight} · tracking ${track}</div>
        </div>
        <div class="${t.name}">The quick brown fox jumps over the lazy dog</div>
      </div>`;
    })
    .join("");

  const spaceRows = [...lightVars.entries()]
    .filter(([k]) => k.startsWith("--space-"))
    .map(
      ([k, v]) => `<div class="token-row">
        <span class="mono token-name">${k}</span>
        <span class="muted mono token-val">${v}</span>
        <div class="space-bar" style="width:var(${k})"></div>
      </div>`
    )
    .join("");

  const shapeCards = [...lightVars.entries()]
    .filter(([k]) => k.startsWith("--shape-"))
    .map(
      ([k, v]) => `<div class="shape-card">
        <div class="shape-box" style="border-radius:var(${k})"></div>
        <div class="mono">${k}</div>
        <div class="muted mono">${v}</div>
      </div>`
    )
    .join("");

  const strokeCards = [...lightVars.entries()]
    .filter(([k]) => k.startsWith("--stroke-"))
    .map(
      ([k, v]) => `<div class="shape-card">
        <div class="stroke-line" style="border-bottom:var(${k}) solid var(--color-primary)"></div>
        <div class="mono">${k}</div>
        <div class="muted mono">${v}</div>
      </div>`
    )
    .join("");

  const elevationCards = [...lightVars.entries()]
    .filter(([k]) => k.startsWith("--elevation-"))
    .map(
      ([k, v]) => `<div class="shape-card">
        <div class="elev-box" style="box-shadow:0 var(${k}) calc(var(${k}) * 2) color-mix(in srgb,var(--color-shadow) 18%,transparent)"></div>
        <div class="mono">${k}</div>
        <div class="muted mono">${v}</div>
      </div>`
    )
    .join("");

  const stateCards = [...lightVars.entries()]
    .filter(([k]) => k.startsWith("--state-"))
    .map(
      ([k, v]) => `<div class="shape-card">
        <div class="state-box"><span style="opacity:var(${k})"></span></div>
        <div class="mono">${k}</div>
        <div class="muted mono">${v} (${Math.round(Number(v) * 100)}%)</div>
      </div>`
    )
    .join("");

  const extraCss = `
.muted{color:var(--color-on-surface-variant)}
.meta-pills{display:flex;gap:var(--space-2);flex-wrap:wrap;margin-top:var(--space-4)}
.pair-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--size-card),1fr));gap:var(--space-4);margin-top:var(--space-4)}
.pair-card,.swatch-card,.shape-card{border:var(--stroke-thin) solid var(--color-outline-variant);border-radius:var(--shape-large);overflow:hidden;background:var(--color-surface-container-low)}
.pair-preview{padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-1)}
.pair-meta,.swatch-meta{padding:var(--space-3);display:flex;flex-direction:column;gap:var(--space-1)}
.swatch-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--size-swatch-min),1fr));gap:var(--space-3);margin-top:var(--space-4)}
.swatch-chip{height:var(--space-12);border-bottom:var(--stroke-thin) solid var(--color-outline-variant)}
.ref-details{margin-top:var(--space-6);border:var(--stroke-thin) solid var(--color-outline-variant);border-radius:var(--shape-large);padding:var(--space-4);background:var(--color-surface-container-low)}
.ref-details summary{cursor:pointer;display:flex;align-items:center;gap:var(--space-3);flex-wrap:wrap}
.ref-strip{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--size-reference-stop),1fr));gap:var(--space-2);margin-top:var(--space-2)}
.ref-stop{display:flex;flex-direction:column;gap:var(--space-1)}
.ref-box{height:var(--space-8);border-radius:var(--shape-extra-small);border:var(--stroke-thin) solid var(--color-outline-variant)}
.type-list{display:flex;flex-direction:column;gap:var(--space-4);margin-top:var(--space-4)}
.type-row{padding:var(--space-4);border:var(--stroke-thin) solid var(--color-outline-variant);border-radius:var(--shape-large);display:flex;flex-direction:column;gap:var(--space-2)}
.type-meta{display:flex;justify-content:space-between;gap:var(--space-4);flex-wrap:wrap}
.token-list{display:flex;flex-direction:column;gap:var(--space-2);margin-top:var(--space-4)}
.token-row{display:grid;grid-template-columns:var(--size-token-label) var(--space-16) 1fr;align-items:center;gap:var(--space-3);min-height:var(--space-6)}
.space-bar{height:var(--space-3);background:var(--color-primary);border-radius:var(--shape-extra-small)}
.shape-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--size-shape-card-min),1fr));gap:var(--space-3);margin-top:var(--space-4)}
.shape-card{padding:var(--space-3);display:flex;flex-direction:column;gap:var(--space-2)}
.shape-box{height:var(--space-12);background:var(--color-primary-container);border:var(--stroke-thin) solid var(--color-primary)}
.stroke-line{height:var(--space-6);margin-bottom:var(--space-2)}
.elev-box{height:var(--space-12);background:var(--color-surface-container-lowest);border-radius:var(--shape-small)}
.state-box{height:var(--space-10);border-radius:var(--shape-small);border:var(--stroke-thin) solid var(--color-outline-variant);position:relative;overflow:hidden}
.state-box span{position:absolute;inset:0;background:var(--color-primary)}
`;

  const bodyHtml = `
<h1 class="type-headline-medium" style="margin-top:var(--space-6)">Foundations</h1>
<p class="note type-body-large">Every swatch, scale bar, type sample, and token name below is generated directly from <code class="mono">css/tokens.css</code>. Toggle Dark mode to inspect live semantic color switching.</p>
<div class="meta-pills">
  <span class="tag primary type-label-medium">Seed: ${escapeHtml(seed)}</span>
  <span class="tag type-label-medium">Font: ${escapeHtml(brandFont)}</span>
</div>

<h2 class="type-headline-small">System Colors — Paired Roles</h2>
<p class="note type-body-medium">Always pair a fill with its matching <code class="mono">on-*</code> role. Light / Dark hex values are shown below each variable.</p>
<div class="pair-grid">${pairCards}</div>

<h2 class="type-headline-small">System Colors — Surfaces, Neutrals &amp; Outlines</h2>
<div class="swatch-grid">${surfaceCards}</div>

<details class="ref-details">
  <summary>
    <span class="type-title-medium">Reference Tonal Palettes</span>
    <span class="tag warning type-label-medium">Reference only — never use in components</span>
  </summary>
  <p class="note type-body-small">Raw tonal ramps generated from the seed color. Use only for inspecting the palette or defining System roles.</p>
  ${refPalettesHtml}
</details>

<h2 class="type-headline-small">Typography</h2>
<p class="note type-body-medium">Use <code class="mono">.type-*</code> preset classes rather than mixing font primitives by hand.</p>
<div class="type-list">${typeHtml}</div>

<h2 class="type-headline-small">Spacing</h2>
<p class="note type-body-medium">4px grid (<code class="mono">--space-*</code>).</p>
<div class="token-list">${spaceRows}</div>

<h2 class="type-headline-small">Shape</h2>
<div class="shape-grid">${shapeCards}</div>

<h2 class="type-headline-small">Stroke &amp; Elevation</h2>
<div class="shape-grid">${strokeCards}${elevationCards}</div>

<h2 class="type-headline-small">Interaction State Opacities</h2>
<p class="note type-body-medium">Tokens are 0–1 for CSS/code (Figma converts to 0–100).</p>
<div class="shape-grid">${stateCards}</div>
`;

  return { extraCss, bodyHtml };
}

function renderComponentsFromTemplate(templateHtml) {
  const styleMatch = templateHtml.match(/\/\*TOKENS_CSS\*\/([\s\S]*?)<\/style>/);
  const svgMatch = templateHtml.match(/(<svg[\s\S]*?<\/svg>)/);
  const mainMatch = templateHtml.match(/<div class="bar">[\s\S]*?<\/div>\s*([\s\S]*?)<\/main>/);
  const scriptMatch = templateHtml.match(/<script>([\s\S]*?)const root=document\.documentElement/);

  let extraCss = styleMatch ? styleMatch[1] : "";
  // Remove rules already provided by SHARED_CSS to keep output lean
  extraCss = extraCss.replace(/:root\{box-sizing[\s\S]*?\.tag\.info\{[^}]+\}/, (m) => {
    const idx = m.indexOf("/* state layer");
    return idx >= 0 ? m.slice(idx) : m;
  });

  let bodyHtml = mainMatch ? mainMatch[1] : "";
  bodyHtml = bodyHtml.replace("<!-- ICONS_DEMO -->", renderIconCatalog());
  const tocItems = [];
  bodyHtml = bodyHtml.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (_, attrs, title) => {
    const clean = title.replace(/<[^>]+>/g, "").trim();
    const id = "c-" + clean.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    tocItems.push({ id, title: clean });
    return `<h2 id="${id}"${attrs}>${title}</h2>`;
  });
  const tocHtml = tocItems.length
    ? `<nav class="toc" aria-label="Components">${tocItems.map((i) => `<a href="#${i.id}" class="type-label-medium">${escapeHtml(i.title)}</a>`).join("")}</nav>`
    : "";
  bodyHtml = bodyHtml.replace(/(<p class="note[^"]*">[\s\S]*?<\/p>)/, `$1\n${tocHtml}`);

  return {
    extraCss,
    svgDefs: svgMatch ? svgMatch[1] : "",
    bodyHtml,
    extraScript: scriptMatch ? scriptMatch[1] : "",
  };
}

function renderIconCatalog() {
  const manifest = JSON.parse(readUtf8("icons/manifest.json"));
  const items = manifest.icons.map((name) => {
    const svgPath = path.join(root, "icons", "material-symbols", "rounded", `${name}.svg`);
    let svg = fs.readFileSync(svgPath, "utf8");
    svg = svg.replace(/\s(width|height)="[^"]*"/g, "");
    svg = svg.replace(/<svg\b/, '<svg class="ds-icon ds-icon--m" aria-hidden="true" focusable="false"');
    return `<div class="icon-item">${svg}<span class="mono">${escapeHtml(name)}</span></div>`;
  }).join("");
  return `<div class="icon-catalog">${items}</div>`;
}

function renderExport(files) {
  const cardsHtml = files
    .map((f, idx) => {
      const kb = (Buffer.byteLength(f.content, "utf8") / 1024).toFixed(1);
      const lineCount = f.content.split(/\r?\n/).length;
      return `<article class="exp-card">
        <div class="exp-head">
          <div>
            <div class="mono type-title-medium">${escapeHtml(f.path)}</div>
            <p class="muted type-body-medium" style="margin-top:var(--space-1)">${escapeHtml(f.description)}</p>
            <div class="muted mono" style="margin-top:var(--space-2)">${kb} KB · ${lineCount} lines</div>
          </div>
          <div class="exp-actions">
            <button class="btn outlined s sl type-label-medium" data-copy="${idx}">Copy</button>
            <button class="btn filled s sl type-label-medium" data-dl="${idx}">Download</button>
          </div>
        </div>
        <details class="exp-preview">
          <summary class="type-label-medium muted">Preview generated file</summary>
          <pre class="mono">${escapeHtml(f.content)}</pre>
        </details>
      </article>`;
    })
    .join("");

  const extraCss = `
.exp-list{display:flex;flex-direction:column;gap:var(--space-4);margin-top:var(--space-6)}
.exp-card{border:var(--stroke-thin) solid var(--color-outline-variant);border-radius:var(--shape-large);padding:var(--space-4);background:var(--color-surface-container-low)}
.exp-head{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--space-4);flex-wrap:wrap}
.exp-actions{display:flex;gap:var(--space-2);flex-wrap:wrap}
.exp-preview{margin-top:var(--space-3);border-top:var(--stroke-thin) solid var(--color-outline-variant);padding-top:var(--space-3)}
.exp-preview summary{cursor:pointer}
.exp-preview pre{margin:var(--space-3) 0 0;padding:var(--space-3);border-radius:var(--shape-large);background:var(--color-surface-container);overflow:auto;max-height:var(--size-form-group);white-space:pre}
.muted{color:var(--color-on-surface-variant)}
`;

  const payload = JSON.stringify(
    files.map((f) => ({ filename: path.basename(f.path), content: f.content }))
  ).replace(/<\/script>/gi, "<\\/script>");

  const extraScript = `
const FILES=${payload};
document.querySelectorAll('[data-copy]').forEach(btn=>{
  btn.onclick=async()=>{
    const f=FILES[Number(btn.dataset.copy)];
    try{await navigator.clipboard.writeText(f.content);btn.textContent='Copied';setTimeout(()=>btn.textContent='Copy',1500)}
    catch{btn.textContent='Copy failed'}
  };
});
document.querySelectorAll('[data-dl]').forEach(btn=>{
  btn.onclick=()=>{
    const f=FILES[Number(btn.dataset.dl)];
    const blob=new Blob([f.content],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download=f.filename;a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
});
`;

  const bodyHtml = `
<h1 class="type-headline-medium" style="margin-top:var(--space-6)">Export</h1>
<p class="note type-body-large">Only files produced by the build are offered here. Every copy and download is embedded directly from the latest build output—no hand-written token copies can drift.</p>
<div class="exp-list">${cardsHtml}</div>
`;

  return { extraCss, bodyHtml, extraScript };
}

function main() {
  const tokensCss = readUtf8("css/tokens.css");
  const parsed = parseTokensCss(tokensCss);
  const specs = getComponentSpecs();
  const iconNames = JSON.parse(readUtf8("icons/manifest.json")).icons;
  const reactExports = getReactExports();

  // 1. Generate llms.txt first so Export includes the fresh build artifact
  const llmsTxt = buildLlmsTxt(parsed, specs, iconNames, reactExports);
  writeUtf8("llms.txt", llmsTxt);

  // 2. Foundations -> preview/index.html
  const foundations = renderFoundations(parsed);
  const indexHtml = renderShell({
    title: "Foundations — Design System",
    description: "Visual tokens and foundations generated from css/tokens.css.",
    active: "foundations",
    tokensCss,
    ...foundations,
  });
  writeUtf8("preview/index.html", indexHtml);

  // 3. Components -> preview/components.html
  const templateHtml = readUtf8("preview/template.html");
  const components = renderComponentsFromTemplate(templateHtml);
  const componentsHtml = renderShell({
    title: "Components — Design System",
    description: "Component gallery generated from css/tokens.css.",
    active: "components",
    tokensCss,
    ...components,
  });
  writeUtf8("preview/components.html", componentsHtml);

  // 4. Export -> preview/export.html (strictly build-produced files)
  const buildFiles = [
    { path: "css/tokens.css", description: "CSS custom properties (light & dark) and .type-* utility classes." },
    { path: "tokens/system.light.json", description: "W3C DTCG semantic color roles for light mode." },
    { path: "tokens/system.dark.json", description: "W3C DTCG semantic color roles for dark mode." },
    { path: "tokens/layout.json", description: "W3C DTCG spacing, shape, stroke, elevation, typography, and state tokens." },
    { path: "tokens/reference.json", description: "W3C DTCG raw tonal palettes generated from the seed color (reference only)." },
    { path: "llms.txt", description: "AI-agent index with core rules, valid token names, and component spec links." },
  ].map((f) => ({ ...f, content: readUtf8(f.path) }));

  const exportPage = renderExport(buildFiles);
  const exportHtml = renderShell({
    title: "Export — Design System",
    description: "Download or copy build-produced design system files.",
    active: "export",
    tokensCss,
    ...exportPage,
  });
  writeUtf8("preview/export.html", exportHtml);

  console.log(
    [
      `llms.txt (${Math.round(llmsTxt.length / 1024)} KB)`,
      `preview/index.html (${Math.round(indexHtml.length / 1024)} KB)`,
      `preview/components.html (${Math.round(componentsHtml.length / 1024)} KB)`,
      `preview/export.html (${Math.round(exportHtml.length / 1024)} KB)`,
    ].join(" | ")
  );
}

main();
