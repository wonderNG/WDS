# List row

A standalone horizontal row for settings, menus, file lists, or selectable items. Supports static display or interactive click/focus states.

## Status

| Part | Figma | Code |
|---|---|---|
| `list-row` | not yet | React (initial) |

## Anatomy

- **Container**: full-width row (`space/14` 56px min-height for 1-line, `space/16` 64px+ for 2-line), horizontal padding `space/4` (`16px`).
- **Leading slot** (optional): `Avatar`, `File type icon`, `Icon` (`space/6`), or `Checkbox` / `Radio`.
- **Content**: headline (`type/body-large` in `on-surface`) + optional supporting text (`type/body-medium` in `on-surface-variant`).
- **Trailing slot** (optional): metadata text (`type/label-medium` in `on-surface-variant`), `Switch`, `Tag`, or `Icon button`.

## Props

| Prop | Values | Default |
|---|---|---|
| `interactive` | boolean | `false` |
| `selected` | boolean | `false` |
| `state` | `enabled`, `hover`, `focus`, `pressed`, `disabled` (when `interactive`) | `enabled` |

## Layout

| Property | Token |
|---|---|
| Min height | `space/14` (56) |
| Padding | `space/3` (12) vertical, `space/4` (16) horizontal |
| Slot gap | `space/4` (16) |
| Corner radius (when standalone/carded) | `shape/large` (16) |

## Colors

| Part | Default | Selected |
|---|---|---|
| Fill | `surface` | `secondary-container` |
| Headline | `on-surface` | `on-secondary-container` |
| Supporting & trailing text | `on-surface-variant` | `on-secondary-container` |
| State layer (`interactive`) | `on-surface` | `on-secondary-container` |

## Do

- Separate stacked `List row`s with full-width or inset `Divider`s.
