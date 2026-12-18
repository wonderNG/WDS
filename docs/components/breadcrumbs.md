# Breadcrumbs

A horizontal trail showing the current page's location in the site hierarchy.

## Status

| Part | Figma | Code |
|---|---|---|
| `breadcrumbs` | not yet | React (initial) |

## Anatomy

- **Nav container**: `<nav aria-label="Breadcrumb">` with horizontal flex list.
- **Parent items**: clickable links (`type/body-medium` in `on-surface-variant`, transitioning to `on-surface` on hover, `shape/extra-small` focus ring).
- **Separator**: chevron icon (`space/4` 16px) or `/` in `on-surface-variant`, `aria-hidden="true"`.
- **Current item**: non-clickable item (`type/title-small` in `on-surface`, `surface-container` fill, `stroke/thin` `outline-variant` border, `shape/medium` corners, `aria-current="page"`).

## Layout

| Property | Token |
|---|---|
| Item & separator gap | `space/2` (8) |
| Separator icon size | `space/4` (16) |
| Parent link typography | `type/body-medium` |
| Current page typography | `type/title-small` |
| Current page padding | `space/1` (4) vertical, `space/3` (12) horizontal |
| Current page corner radius | `shape/medium` (12) |
| Current page border | `stroke/thin` `outline-variant` |
| Focus ring | `stroke/thick` `primary`, offset `stroke/thick` |

## Colors

| Part | Token |
|---|---|
| Parent link (default) | `on-surface-variant` |
| Parent link (hover) | `on-surface` |
| Separator | `on-surface-variant` |
| Current page text | `on-surface` |
| Current page fill | `surface-container` |
| Current page border | `outline-variant` |

## Do

- Always mark the final item with `aria-current="page"` and keep it non-interactive.
