# Dialog

A modal overlay for critical decisions, confirmations, or focused short forms.

## Status

| Part | Figma | Code |
|---|---|---|
| `dialog` | not yet | React (initial) |

## Anatomy

- **Scrim**: full-viewport backdrop in `scrim` at `state/disabled-content` (0.38).
- **Container**: centered surface (`surface-container-high`, `shape/extra-large` `28px` corners, `elevation/3`).
- **Header**: optional top icon (`space/6`, centered or leading), title (`type/headline-small`), and optional top-right close `Icon button` (`standard`, `m`).
- **Body**: supporting copy (`type/body-medium` in `on-surface-variant`) or form fields.
- **Footer**: right-aligned `Button` actions (`text` for secondary/cancel, `filled` or `tonal` for primary), gap `space/2`.

## Props

| Prop | Values | Default |
|---|---|---|
| `icon` | boolean, icon | off |
| `dismissible` | boolean (shows close `Icon button`) | `false` |
| `title` | text | required |

## Layout

| Property | Token |
|---|---|
| Corner radius | `shape/extra-large` (28) |
| Padding | `space/6` (24) |
| Section gap (header → body → footer) | `space/4` (16) |
| Footer button gap | `space/2` (8) |
| Min / max width | `size/dialog-min` (280px) – `size/dialog-max` (560px) |
| Elevation | `elevation/3` |

## Colors

| Part | Token |
|---|---|
| Scrim | `scrim` at `state/disabled-content` (0.38) |
| Container | `surface-container-high` |
| Top icon | `secondary` |
| Title | `on-surface` |
| Body | `on-surface-variant` |

## Do

- Trap focus inside the open dialog, allow `Escape` to close, and return focus to the trigger.
- Use clear verb labels on action buttons ("Delete file", "Save changes") instead of generic "OK".
