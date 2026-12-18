# Alert / Banner

An inline status message that communicates important information, warnings, errors, or confirmations within a page or form.

## Status

| Variant | Figma | Code |
|---|---|---|
| `neutral`, `info`, `success`, `warning`, `error` | not yet | React (initial) |

## Anatomy

- **Container**: rounded box (`shape/large` `16px` corners, `space/4` padding).
- **Leading icon**: status icon (`space/5`, 20px).
- **Content**: title (`type/title-small`) and optional description (`type/body-medium`).
- **Actions** (optional): inline `Button` (`text` or `outlined`, `s`) and/or close `Icon button` (`standard`, `s`).

## Props

| Prop | Values | Default |
|---|---|---|
| `tone` | `neutral`, `info`, `success`, `warning`, `error` | `info` |
| `dismissible` | boolean | `false` |

## Layout

| Property | Token |
|---|---|
| Corner radius | `shape/large` (16) |
| Padding | `space/4` (16) |
| Gap (icon → text → actions) | `space/3` (12) |
| Leading icon size | `space/5` (20) |
| Title | `type/title-small` |
| Description | `type/body-medium` |

## Colors

| `tone` | Container | Text & Icon | Border (optional) |
|---|---|---|---|
| `neutral` | `surface-container-high` | `on-surface` (desc `on-surface-variant`) | `stroke/thin` `outline-variant` |
| `info` | `info-container` | `on-info-container` | none |
| `success` | `success-container` | `on-success-container` | none |
| `warning` | `warning-container` | `on-warning-container` | none |
| `error` | `error-container` | `on-error-container` | none |

## Do

- Use `Alert / Banner` for persistent inline feedback; use `Toast / Snackbar` for transient notifications.
