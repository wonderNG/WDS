# Progress

Visualizes ongoing operations or loading placeholders. Three forms: **Linear bar**, **Circular spinner**, and **Skeleton**.

## Status

| Variant | Figma | Code |
|---|---|---|
| `linear`, `circular`, `skeleton` | not yet | React (initial) |

## Anatomy & Layout

### Linear bar
- **Track**: full-width bar, `space/1` (`4px`) height, `shape/full` corners, `secondary-container` fill.
- **Indicator**: `primary` fill, `shape/full` corners (determinate `0–100%` width, or animated indeterminate sweep).

### Circular spinner
- **Ring**: `stroke/thick` (`2px`) or `space/1` (`4px`) border in `secondary-container` with `primary` active arc, rotating smoothly.
- **Sizes**: `s` (`space/5` 20px, for inline buttons), `m` (`space/8` 32px), `l` (`space/12` 48px).

### Skeleton
- **Placeholder block**: `surface-container-highest` fill with `shape/large` (`16px`) corners (or `shape/full` for circular avatars/text lines) and subtle pulse animation.

## Props

| Prop | Values | Default |
|---|---|---|
| `variant` | `linear`, `circular`, `skeleton` | `linear` |
| `size` (`circular`) | `s`, `m`, `l` | `m` |
| `indeterminate` | boolean | `true` |
| `value` | `0–100` (when `indeterminate` is `false`) | `0` |

## Colors

| Part | Token |
|---|---|
| Active indicator (`linear`, `circular`) | `primary` |
| Track (`linear`, `circular`) | `secondary-container` |
| Skeleton fill | `surface-container-highest` |

## Do

- Include `role="progressbar"` and `aria-valuenow` (when determinate) or `aria-busy="true"` (for skeletons).
