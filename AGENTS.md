# AGENTS.md — rules for any AI (or human) building UI with this design system

This repo is the visual foundation for my apps. Material Design 3 is the base; Untitled UI is a secondary reference.
Follow these rules in every language and framework.

## Source of truth

- `tokens/*.json` (W3C DTCG format). Everything visual comes from here.
- `docs/components/*.md`: one spec per component (anatomy, props, states, token mapping).
- If code and a spec disagree, the spec wins. If a spec and the tokens disagree, the tokens win.

## Token layers

1. **Reference** (`tokens/reference.json`): raw palettes. **Never use in components.**
2. **System** (`tokens/system.light.json`, `system.dark.json`): semantic color roles (`primary`, `on-primary`, `surface-container`, ...). Same names in both modes; only values differ.
3. **Layout** (`tokens/layout.json`): spacing, shape, elevation, font primitives, type presets, interaction and shadow opacity, and motion durations.

## Icons

- Use **Material Symbols Rounded** as the default for general-purpose UI icons.
- Keep icons local to the design-system package; do not fetch icons from Google at runtime.
- Add a symbol to the local icon set when a product needs one that is not included yet. Use the official Material Symbols catalog as the source and preserve its Apache 2.0 license notice.
- Use the custom `File type icon` component for file-type badges; it is not a Material Symbol.
- Render icons as SVG so their color follows `currentColor` and the appropriate System role. Do not use ligature text as the icon rendering mechanism.

## Rules

1. **Never hardcode** a color, size, radius, font, line height, tracking or opacity. Use a token. If none fits, say so and propose a new token instead of inventing a value.
2. **Colors**: only System roles. A fill and its text come as a pair (`primary` + `on-primary`, `secondary-container` + `on-secondary-container`). Never put `on-*` text on a fill that isn't its pair.
3. **Sizing**: use `space/*` for the 4px spacing grid and `size/*` for semantic component widths. Corners: only `shape/*` (pill-shaped controls use `shape/full`). Borders, indicators and focus ring width/offset: only `stroke/*` (`stroke/thin` 1px, `stroke/thick` 2px).
4. **Typography**: use a type preset (`type/body-large`, `type/label-large`, ...). Do not mix primitives by hand unless defining a new preset.
5. **Interaction states** are state layers, not new colors: an overlay in the component's content color, at `state/hover` (0.08), `state/focus` (0.10), `state/pressed` (0.10), `state/dragged` (0.16). Disabled: container at `state/disabled-container` (0.12) of `on-surface`, content at `state/disabled-content` (0.38) of `on-surface`.
6. **Opacity units**: tokens are 0–1 (CSS, Swift, Compose). Figma variables use 0–100; the Figma plugin converts. Never copy a Figma percentage into code.
7. **Focus** must always be visible: ring in `primary`, width `stroke/thick`, offset `stroke/thick`, outside the component.
8. **Light and dark** share role names. Never branch on mode inside a component; switch the token set.
9. **Naming**: component properties use lowercase, hyphenated names (`variant`, `size`, `state`, `icon-leading`). Keep the same names in every framework.

## Intentional departures from Material

These are decisions, not mistakes. Follow the spec, not Material's defaults.

- Text field corners use `shape/large` (16px), not Material's 4px.
- State names are `enabled`, `hover`, `focus`, `pressed`, `disabled` (plus `error` for fields) in every component.
- Icon button and Text field icon sizes are on the spacing scale (20 or 24), not Material's 18.
- Checkbox corners use `shape/extra-small` (4px, Material uses 2px).
- Checkbox, radio and switch borders are `stroke/thin` in `primary` (Material uses 2px in `on-surface-variant`).
- Interaction state layers sit inside the control (checkbox, radio, switch); there is no larger 40px halo.
- Switch has no error state. The unchecked switch thumb is `outline` and does not change color on hover, focus or pressed.

## Building a component

1. Read its spec in `docs/components/`.
2. Map every visual property to a token as listed in the spec.
3. Implement variants and states as specified; do not add variants that aren't in the spec.
4. Check: no raw hex, no raw px outside tokens, no raw font values.

## Translating to a new language or framework

Keep the same props and state names. Re-implement the component from its spec and the tokens, then compare against the HTML preview and the React adapter. Platform differences (focus handling, animation, accessibility APIs) are expected; the visual result is not allowed to drift.

## Using in a React / Next.js app

- Import `design-system/tokens.css`, `design-system/icons.css`, and `design-system/react/styles.css` once in your root layout or global CSS.
- Always compose UI from `design-system/react` components and `design-system/icons` (`Icon`) before writing custom markup. Never recreate `Button`, `Card`, `TextField`, `Select`, `Table`, `Dialog`, etc. with raw HTML or utility classes.
- Custom component props are lowercase hyphenated (`icon-leading`, `supporting-text`, `on-dismiss`, `action-label`, `on-value-change`, `selected-rows`), not camelCase. See `llms.txt` for the generated export list.
- `design-system/react` is a `"use client"` entry point for Next.js App Router; keep event/callback props inside Client Components.

## Current status

- Tokens: done (seed `#68448E`, font Source Sans 3).
- Component specs are in `docs/components/`; the HTML preview covers the documented components, including menu, select, phone field, file type icons, Foundations, and Export.
- `preview/prototype.html` is a realistic multi-screen workspace used to exercise component compositions and flows.
- Figma implementation status varies by component; check each spec's Status section before assuming a component is available in Figma.
- CSS output exists (`css/tokens.css`: `--color-*`, `--space-*`, `--shape-*`, `--stroke-*`, `--font-*`, `--state-*`, and `.type-*` classes). Preview gallery in `preview/` is the reference HTML implementation.
- A React adapter is available in `react/` and is built into `dist/` for package consumers. Check each component spec and the React props before assuming every edge case is complete.
- Not built yet: Tailwind/native outputs and framework adapters beyond React.
