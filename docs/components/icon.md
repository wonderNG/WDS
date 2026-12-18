# Icon

A decorative or labeled SVG symbol from the local Material Symbols Rounded catalog.

## Status

| Variant | Figma | Code |
|---|---|---|
| Material Symbols Rounded, weight 400, unfilled | specified | React (initial) |

## Props

| Prop | Values | Default |
|---|---|---|
| `name` | a name in `icons/manifest.json` | required |
| `size` | `s`, `m`, `l` | `m` |
| `title` | accessible name | none |
| `className` | CSS class | none |

Remaining SVG props are forwarded to the root `<svg>` element. The icon inherits its color from `currentColor`; the parent component supplies the appropriate System role.

## Layout

| Size | Token | Dimensions |
|---|---|---|
| `s` | `space/5` | 20 × 20 |
| `m` | `space/6` | 24 × 24 |
| `l` | `space/6` | 24 × 24 |

## Accessibility

- Without `title` or `aria-label`, the icon is hidden from assistive technology and is not focusable.
- With `title` or `aria-label`, the icon is exposed as an image with that label.
- Inside a control that already has an accessible name, leave the icon decorative.

## Do

- Use the Material Symbols Rounded name from the generated `IconName` type.
- Import `icons.css` alongside `tokens.css` so dimensions come from layout tokens.
- Add missing icons to `icons/manifest.json`, then regenerate with `npm run icons:sync`.

## Don't

- Don't render icon names as text ligatures or fetch SVGs at runtime.
- Don't add a color prop; use the parent's semantic color role.
- Don't use the custom `File type icon` as a substitute for a general-purpose symbol.
