# Avatar

A circular representation of a user or entity, displaying an image, initials, or a fallback icon, with an optional status indicator and overlapping group layout.

## Status

| Part | Figma | Code |
|---|---|---|
| `avatar`, `avatar-group` | not yet | React (initial) |

## Anatomy

- **Circle**: `shape/full` container with centered image (`object-fit: cover`), initials, or icon.
- **Status dot** (optional): small circular indicator (`space/2` or `space/3`) at the bottom-right with a `stroke/thick` `surface` ring.
- **Avatar group**: horizontal stack with negative `space/2` (`-8px`) overlap and `stroke/thick` `surface` ring around each avatar.

## Props

| Prop | Values | Default |
|---|---|---|
| `size` | `xs`, `s`, `m`, `l`, `xl` | `m` |
| `content` | `image`, `initials`, `icon` | `initials` |
| `status` | `none`, `online`, `offline` | `none` |

## Layout

| `size` | Diameter | Typography (initials) | Status dot |
|---|---|---|---|
| `xs` | `space/6` (24) | `type/label-small` | `space/2` (8) |
| `s` | `space/8` (32) | `type/label-medium` | `space/2` (8) |
| `m` | `space/10` (40) | `type/title-small` | `space/3` (12) |
| `l` | `space/12` (48) | `type/title-medium` | `space/3` (12) |
| `xl` | `space/16` (64) | `type/headline-small` | `space/4` (16) |

## Colors

| Part | Token |
|---|---|
| Initials / icon fill | `primary-container` |
| Initials / icon text | `on-primary-container` |
| Overflow (`+N`) fill | `surface-container-highest` + `on-surface-variant` |
| Status `online` | `success` |
| Status `offline` | `outline` |
| Ring / cutout border | `stroke/thick` `surface` |

## Do

- Always provide `alt` text for image avatars or `aria-label` when the avatar conveys who/what it represents.
