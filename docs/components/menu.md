# Menu

A floating list of actions or choices anchored to a trigger (such as an Icon button, Select, or Phone field).

## Status

| Part | Figma | Code |
|---|---|---|
| `menu`, `menu-item` | not yet | React (initial) |

## Anatomy

- **Container**: floating surface holding one or more `menu-item` rows (and optional `Divider`s between groups).
- **Menu item**: a full-width row with:
  - **Leading icon** (optional): plain icon (`space/5`, 20px).
  - **Label**: primary item text.
  - **Trailing element** (optional): checkmark (when `selected`) or shortcut/metadata text.
  - **State layer**: full-row overlay in `on-surface` (or `on-secondary-container` when `selected`).

## Props

### `menu`

| Prop | Values | Default |
|---|---|---|
| `elevation` | `elevation/2` | `elevation/2` |

### `menu-item`

| Prop | Values | Default |
|---|---|---|
| `state` | `enabled`, `hover`, `focus`, `pressed`, `disabled` | `enabled` |
| `selected` | boolean | `false` |
| `icon-leading` | boolean, icon | off |
| `trailing-text` | text | none |

## Layout

| Property | Token |
|---|---|
| Container corner radius | `shape/large` (16) |
| Container vertical padding | `space/2` (8) |
| Container min-width | `size/menu-min` (128px) or trigger width |
| Container border | `stroke/thin` `outline-variant` |
| Item height | `space/12` (48) |
| Item horizontal padding | `space/4` (16); `space/3` (12) on a side with an icon |
| Item gap (icon to label) | `space/3` (12) |
| Leading / trailing icon size | `space/5` (20) |
| Label | `type/body-large` |
| Trailing text | `type/label-medium` |

## Colors

| Part | Unselected | Selected |
|---|---|---|
| Container | `surface-container` | — |
| Item fill | transparent | `secondary-container` |
| Label | `on-surface` | `on-secondary-container` |
| Icons | `on-surface-variant` | `on-secondary-container` |
| Trailing text | `on-surface-variant` | `on-secondary-container` |

## States (`menu-item`)

| State | Visual |
|---|---|
| `enabled` | as above |
| `hover` | State layer at `state/hover` (0.08). |
| `focus` | State layer at `state/focus` (0.10); focus ring `stroke/thick` `primary`, offset `-stroke/thick` (inset) or `stroke/thick`. |
| `pressed` | State layer at `state/pressed` (0.10). |
| `disabled` | Label, icons and trailing text in `on-surface` at `state/disabled-content` (0.38); no state layer. |

## Do

- Use `Divider` (`full-width`) with `space/2` vertical margin to separate logical groups.
- Keep item labels concise so they stay on a single line.

## Don't

- Don't put interactive buttons inside a `menu-item`; a row is a single action or option.
