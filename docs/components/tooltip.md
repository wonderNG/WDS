# Tooltip

A compact floating label that explains an icon button or control on hover or keyboard focus.

## Status

| Part | Figma | Code |
|---|---|---|
| `tooltip` | not yet | React (initial) |

## Anatomy

- **Container**: compact pill/box (`inverse-surface` fill, `shape/small` `8px` corners, `elevation/2`).
- **Text**: single short phrase (`type/body-small` in `inverse-on-surface`).

## Props

| Prop | Values | Default |
|---|---|---|
| `placement` | `top`, `bottom`, `left`, `right` | `top` |
| `text` | short string | required |

## Layout

| Property | Token |
|---|---|
| Corner radius | `shape/small` (8) |
| Padding | `space/1` (4) vertical, `space/2` (8) horizontal |
| Gap from trigger | `space/2` (8) |
| Max width | `size/tooltip` (200px) |
| Text | `type/body-small` |
| Elevation | `elevation/2` |

## Colors

| Part | Token |
|---|---|
| Container | `inverse-surface` |
| Text | `inverse-on-surface` |

## Do

- Pair with `aria-describedby` or `role="tooltip"` so screen readers announce it.
- Keep tooltips brief (1–4 words) and never put interactive links inside a plain tooltip.
