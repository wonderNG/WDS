# Tag

A static label that shows a status or a category. It is not interactive.

## Status

| Figma | Code |
|---|---|
| not yet | React (initial) |

## Props

| Prop | Values | Default |
|---|---|---|
| `tone` | `neutral`, `primary`, `success`, `warning`, `error`, `info` | `neutral` |
| `label` | text | "Tag" |
| `icon-leading` | boolean (a dot or an icon) | false |

## Layout and colors

| Property | Token |
|---|---|
| Height | `space/6` (24) |
| Horizontal padding | `space/2` (8) |
| Gap | `space/1` (4) |
| Shape | `shape/large` |
| Text | `type/label-medium` |
| Dot | `space/2` (8), `shape/full`, current text color |

| Tone | Fill | Text and icon |
|---|---|---|
| `neutral` | `surface-container-highest` | `on-surface-variant` |
| `primary` | `primary-container` | `on-primary-container` |
| `success`, `warning`, `error`, `info` | `<tone>-container` | `on-<tone>-container` |

No states.

## Do

- Keep labels to one or two words.
- Pair color with a word; the label states the meaning.

## Don't

- Don't make a tag clickable; use a Chip.
- Don't rely on color alone to carry the meaning.

## Accessibility

- The label text carries the meaning. A dot or color alone is not enough.
