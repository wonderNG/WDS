# Toast / Snackbar

A brief, transient notification anchored to the bottom of the viewport, with an optional single action and dismiss button.

## Status

| Part | Figma | Code |
|---|---|---|
| `toast` | not yet | React (initial) |

## Anatomy

- **Container**: `inverse-surface` bar (`shape/large` `16px` corners, `elevation/3`).
- **Leading icon** (optional): status icon (`space/5`, 20px).
- **Message**: concise text (`type/body-medium` in `inverse-on-surface`).
- **Action** (optional): `text` `Button` (`s`) styled in `inverse-primary`.
- **Close** (optional): `Icon button` (`standard`, `s`) in `inverse-on-surface`.

## Props

| Prop | Values | Default |
|---|---|---|
| `action-label` | text | none |
| `dismissible` | boolean | `false` |
| `icon` | boolean, icon | off |

## Layout

| Property | Token |
|---|---|
| Corner radius | `shape/large` (16) |
| Min height | `space/12` (48) |
| Padding | `space/3` (12) vertical, `space/4` (16) horizontal |
| Gap | `space/3` (12) |
| Elevation | `elevation/3` |
| Message | `type/body-medium` |

## Colors

| Part | Token |
|---|---|
| Container | `inverse-surface` |
| Message & close icon | `inverse-on-surface` |
| Action button | `inverse-primary` |

## Do

- Keep messages to 1–2 short lines; auto-dismiss only when there is no critical action required.
