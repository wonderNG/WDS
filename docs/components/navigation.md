# Navigation

App-shell navigation consisting of a **Top app bar** and a **Sidebar** drawer.

## Status

| Part | Figma | Code |
|---|---|---|
| `top-bar`, `sidebar`, `nav-item` | not yet | React (initial) |

## Anatomy

### Top app bar
- **Container**: full-width bar (`space/16` 64px height, `surface`, `stroke/thin` `outline-variant` bottom border).
- **Leading slot**: optional menu/back `Icon button` (`standard`, `m`) + brand/page title (`type/title-large`).
- **Trailing slot**: action `Icon button`s (`standard`, `m`) and/or `Avatar` (`s`).

### Sidebar
- **Container**: vertical panel (`surface-container-low`, `stroke/thin` `outline-variant` right border, `space/4` horizontal padding).
- **Section label** (optional): `type/label-medium` in `on-surface-variant`.
- **Nav item**: full-width pill (`shape/full`, `space/12` 48px height) with optional leading icon (`space/5`), label (`type/label-large`), optional trailing `Badge`, and state layer.

## Props (`nav-item`)

| Prop | Values | Default |
|---|---|---|
| `selected` | boolean | `false` |
| `state` | `enabled`, `hover`, `focus`, `pressed`, `disabled` | `enabled` |
| `icon-leading` | boolean, icon | off |

## Layout

| Property | Token |
|---|---|
| Top bar height | `space/16` (64) |
| Top bar horizontal padding | `space/4` (16) |
| Sidebar padding | `space/4` (16) |
| Nav item height | `space/12` (48) |
| Nav item padding | `space/4` (16) |
| Nav item gap | `space/3` (12) |
| Nav item corner radius | `shape/full` (9999) |

## Colors (`nav-item`)

| Part | Unselected | Selected |
|---|---|---|
| Fill | transparent | `secondary-container` |
| Label & icon | `on-surface-variant` | `on-secondary-container` |
| State layer | `on-surface-variant` | `on-secondary-container` |

## Do

- Use `aria-current="page"` on the active `nav-item`.
- Keep nav item labels short (1–2 words).
