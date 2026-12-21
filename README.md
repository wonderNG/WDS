# Design System

Visual foundation for my apps. Based on Material Design 3, with Untitled UI as a second reference.
Atomic Design: atoms and molecules are built only from the tokens below.

## Structure

| Path | What it is |
|---|---|
| `tokens/` | Design tokens in W3C DTCG JSON. Source of truth for visual values. |
| `docs/components/` | Source of truth for component anatomy, props, states, and token mapping. |
| `AGENTS.md` | Rules for any AI building UI with this system. `CLAUDE.md` points to it. |
| `css/tokens.css` | Generated CSS variables (light and dark) and type classes. Use this in HTML/CSS. |
| `preview/` | Self-contained HTML gallery of the components, built from `css/tokens.css`. |
| `preview/react/` | Vite-powered development preview for checking the React adapter in a browser. |
| `scripts/` | `generate-tokens.cjs` writes `tokens/` and `css/` from a seed color; `build-preview.cjs` builds the gallery. `npm install && npm run build` |
| `figma-plugin/` | Development plugin that imports `tokens/` into Figma as variables and text styles. |

## Sources of truth

Component behavior and composition come from `docs/components/*.md`; visual values come from `tokens/*.json`. If the preview differs from a component spec, update the preview to match the spec. If a spec and token disagree, the token value wins.

## Icons

- General-purpose UI icons use **Material Symbols Rounded**.
- Package icons as local SVG assets. Apps should not need a network request when an icon renders.
- Add symbols from Google's full Material Symbols catalog to the local set as products need them; keep the Apache 2.0 license notice with redistributed assets.
- `File type icon` is a custom design-system component, separate from Material Symbols.
- The preview uses inline SVGs; the reusable React registry is exported from `design-system/icons` and generated from the curated manifest.

## Using in an app

The package exposes generated tokens, local icons, and the React components. Once this repository is public, install a tagged version from GitHub with `npm install github:<owner>/<repository>#<tag>`. Add the styles to the app's global CSS entry:

```css
@import "design-system/tokens.css";
@import "design-system/icons.css";
@import "design-system/react/styles.css";
```

React components are available from `design-system/react`. This is a **Client Component entry point** for Next.js App Router: import the components directly from Server Components, and Next.js will establish the client boundary and server-render their initial markup. Components with callback props (`onClick`, `on-value-change`, and similar) need those callbacks to be defined in a Client Component; ordinary functions cannot be passed from a Server Component across the boundary. Server-rendered components may be passed through supported `children` slots. The adapter uses the same semantic CSS variables as the HTML preview; applications can override those variables with their own light and dark token sets.

```tsx
import { Button, TextField, Dialog } from "design-system/react";
import { Icon } from "design-system/icons";

<Button icon-leading={<Icon name="add" />}>Create project</Button>
<TextField label="Project name" placeholder="e.g. Website redesign" />
```

The Material Symbols Rounded registry is available from `design-system/icons`; its styles use the package's token CSS:

```tsx
import "design-system/tokens.css";
import { Icon } from "design-system/icons";

<Icon name="directions_bus" aria-hidden="true" />
```

See [packaging decisions](docs/packaging.md) for the target package shape, theme strategy, icon source, and release requirements. This project is licensed under Apache 2.0; third-party icon assets retain their upstream license.

### AI agent setup in consumer apps

When using this package in a separate app repository, add this to that app's `AGENTS.md` or `CLAUDE.md` so AI agents don't skip `node_modules/`:

> Before building or styling any UI, read `node_modules/design-system/llms.txt` and `node_modules/design-system/AGENTS.md`. Use components from `design-system/react` and icons from `design-system/icons` only.

## React preview

Run `npm install`, then `npm run react:dev`. Vite opens the React component preview in your browser. The preview includes light/dark switching, Select keyboard behavior, removable chips, and text field states. `npm run build` regenerates the local ES module icon entry used by Vite; the published icon API remains unchanged.

## Token layers

1. **Reference** (`reference.json`): raw tonal palettes (primary, secondary, tertiary, error, success, warning, neutral). Never used directly in components.
2. **System** (`system.light.json`, `system.dark.json`): semantic color roles (`primary`, `on-surface`, `surface-container`, ...). Components use these.
3. **Layout** (`layout.json`): spacing (4px grid), semantic component sizes, shape, elevation, font primitives (family, weight, size, line height, tracking), type presets, interaction and shadow opacities, and motion durations.

Rules: never hardcode a color, size or font value. Components reference System and Layout tokens only.

## Seed and fonts

- Seed color: `#68448E` (purple). Change `SEED` in the script and re-run to regenerate every palette.
- UI font: Source Sans 3. Change `FONT_FAMILY` in the script.

## Import into Figma (desktop app)

1. Plugins → Development → Import plugin from manifest → `figma-plugin/manifest.json`
2. Run *Token Importer (DTCG)* and select the four JSON files from `tokens/`.
3. Re-running updates existing variables by name; it does not delete variables you removed from the tokens.

On the free plan, Light and Dark become two collections (one mode per collection). On a paid plan they become two modes of one `System` collection.
