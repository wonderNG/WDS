# File type icon

A static document-shaped badge with a folded corner and a short extension label (`PDF`, `DOC`, `XLS`, `PPT`, `IMG`, `VID`, `ZIP`, `CODE`, `GENERIC`), colored using semantic System pairs.

## Status

| Variant | Figma | Code |
|---|---|---|
| `s`, `m`, `l` | not yet | React (initial) |

## Anatomy

- **Page body**: rounded rectangle (`shape/extra-small` on bottom-left, bottom-right, and top-left corners) with a clipped/folded top-right corner.
- **Corner fold**: triangular dog-ear in the top-right corner.
- **Extension pill**: centered horizontal badge across the lower half showing the uppercase file type (`PDF`, `DOC`, etc.) in a paired `*-container` / `on-*-container` fill.

## Props

| Prop | Values | Default |
|---|---|---|
| `type` | `pdf`, `doc`, `xls`, `ppt`, `img`, `vid`, `zip`, `code`, `generic` | `generic` |
| `size` | `s`, `m`, `l` | `m` |

## Layout

| Property | `s` | `m` | `l` |
|---|---|---|---|
| Height | `space/8` (32) | `space/10` (40) | `space/12` (48) |
| Width | `space/6` (24) | `space/8` (32) | `space/10` (40) |
| Corner radius | `shape/extra-small` (4) | `shape/extra-small` (4) | `shape/extra-small` (4) |
| Border | `stroke/thin` `outline-variant` | `stroke/thin` `outline-variant` | `stroke/thin` `outline-variant` |
| Label typography | `type/label-small` | `type/label-small` | `type/label-medium` |

## Colors

No hardcoded brand hexes; every file type maps to an existing System pair so Light and Dark modes work automatically:

| `type` | Page fill | Corner fold | Extension pill fill & text |
|---|---|---|---|
| `generic` | `surface-container-low` | `surface-container-highest` | `surface-container-highest` + `on-surface-variant` |
| `pdf` | `surface-container-low` | `error-container` | `error-container` + `on-error-container` |
| `doc`, `code` | `surface-container-low` | `info-container` | `info-container` + `on-info-container` |
| `xls` | `surface-container-low` | `success-container` | `success-container` + `on-success-container` |
| `ppt`, `zip` | `surface-container-low` | `warning-container` | `warning-container` + `on-warning-container` |
| `img`, `vid` | `surface-container-low` | `primary-container` | `primary-container` + `on-primary-container` |

## Do

- Use `File type icon` in upload rows, file lists, and attachment previews.

## Don't

- Don't hardcode custom brand hex colors (e.g. raw PDF red or Excel green) outside the System tokens.
