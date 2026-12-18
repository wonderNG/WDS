# Tabs

Horizontal navigation for switching between related views at the same level. Three variants: `underline` (default), `pill`, and `enclosed`.

## Status

| Variant | Figma | Code |
|---|---|---|
| `underline`, `pill`, `enclosed` | not yet | React (initial) |

## Anatomy

- **Tab list**: horizontal row of `tab` items.
- **Tab item**: button with optional leading icon (`space/5`), label (`type/title-small`), optional `Badge`, and state layer.
- **Active indicator**:
  - `underline`: `stroke/thick` (`2px`) `primary` bar along the bottom edge, sitting over a full-width `Divider`.
  - `pill`: `surface-container` track (`shape/full` or `shape/large`) where the active tab is a filled pill (`secondary-container` + `on-secondary-container`).
  - `enclosed`: folder-tab style where the active tab has top, left, and right borders (`stroke/thin` `outline-variant`, with `stroke/thick` `primary` on top) and **no bottom border**, sitting flush on the bottom `Divider` (`surface` fill).

## Props

| Prop | Values | Default |
|---|---|---|
| `variant` | `underline`, `pill`, `enclosed` | `underline` |
| `selected` | boolean (per tab) | first tab |
| `state` | `enabled`, `hover`, `focus`, `pressed`, `disabled` | `enabled` |
| `icon-leading` | boolean, icon | off |

## Layout

| Property | Token |
|---|---|
| Tab height | `space/12` (48) (`space/10` 40 for `pill`) |
| Tab horizontal padding | `space/4` (16) |
| Icon-to-label gap | `space/2` (8) |
| Icon size | `space/5` (20) |
| Label | `type/title-small` |
| Corner radius (`pill` track & active pill) | `shape/full` (9999) |
| Corner radius (`enclosed` active tab top) | `shape/large` (16) |

## Colors

| Part | `underline` | `pill` | `enclosed` |
|---|---|---|---|
| Track / Bar | `surface` + bottom `Divider` | `surface-container` | `surface` + bottom `Divider` |
| Inactive text & icon | `on-surface-variant` | `on-surface-variant` | `on-surface-variant` |
| Active text & icon | `primary` | `on-secondary-container` | `on-surface` |
| Active indicator / fill | `stroke/thick` `primary` bottom bar | `secondary-container` fill | `surface` fill, `outline-variant` left/right, `primary` `stroke/thick` top, no bottom border |

## States

- `hover`, `focus`, `pressed`: state layer in the tab's content color (`primary` or `on-surface-variant` / `on-secondary-container`) at `state/hover`, `state/focus`, `state/pressed`; focus ring `stroke/thick` `primary`, offset `stroke/thick`.
- `disabled`: content in `on-surface` at `state/disabled-content` (0.38).

## Do

- Keep tab labels short (1–2 words) on a single line.
- Use `enclosed` when tabs sit directly above a framed panel or editor surface.
