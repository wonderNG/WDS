# Chip

A compact, interactive element for filtering, choosing or removing an item.

## Status

| Figma | Code |
|---|---|
| not yet | React (initial) |

## Props

| Prop | Values | Default |
|---|---|---|
| `selected` | boolean | false |
| `state` | `enabled`, `hover`, `focus`, `pressed`, `disabled` | `enabled` |
| `label` | text | "Chip" |
| `icon-leading` | boolean, icon | false |
| `icon-trailing` | boolean, icon | false |

The React adapter accepts `on-remove` and `dismiss-label` for input chips. When `on-remove` is provided, the trailing icon renders as its own accessible icon button instead of being nested inside the chip button.

Usage patterns, all built from the same component:
- **Filter**: toggles `selected`; a check icon is the leading icon when selected.
- **Assist**: a leading icon, triggers an action.
- **Input**: a trailing close icon removes the item.
- **Suggestion**: no icons, inserts a suggested value.

## Layout

| Property | Token |
|---|---|
| Height | `space/8` (32) |
| Horizontal padding | `space/3` (12); on a side with an icon: `space/2` (8) |
| Gap | `space/2` (8) |
| Icon size | `space/4` (16) |
| Shape | `shape/large` |
| Border | `stroke/thin` |
| Label | `type/label-large` |

## Colors (enabled)

| `selected` | Fill | Border | Label and icon | State layer color |
|---|---|---|---|---|
| false | none | `outline` | `on-surface-variant` | `on-surface-variant` |
| true | `secondary-container` | none | `on-secondary-container` | `on-secondary-container` |

## States

Same recipe as Button: state layer at `state/hover`, `state/focus`, `state/pressed`; focus adds a `primary` ring (`stroke/thick`, offset `stroke/thick`). Disabled: label and icon `on-surface` at `state/disabled-content`; unselected border `outline` at `state/disabled-container`; selected fill `on-surface` at `state/disabled-container`.

## Do

- Use filter chips for a small, visible set of options (two to eight).

## Don't

- Don't use a chip for a primary action; use a Button.
- Don't use a chip for a static label; use a Tag.

## Accessibility

- The visible chip is 32px high. Extend the hit area to at least 44px.
- Filter chips expose a pressed or selected state; the dismiss icon on an input chip needs its own accessible name.
