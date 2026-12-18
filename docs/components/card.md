# Card

A surface container that groups related content and actions. Three visual variants (`elevated`, `filled`, `outlined`), plus an optional `interactive` mode.

## Status

| Variant | Figma | Code |
|---|---|---|
| `elevated`, `filled`, `outlined` | not yet | React (initial) |

## Anatomy

- **Container**: surface with `shape/large` (`16px`) corners and `space/4` (`16px`) internal padding.
- **Header / Body / Footer slots**: flexible content area (`space/2` or `space/3` vertical gap).
- **State layer** (`interactive` only): overlay in `on-surface`.

## Props

| Prop | Values | Default |
|---|---|---|
| `variant` | `elevated`, `filled`, `outlined` | `outlined` |
| `interactive` | boolean | `false` |
| `state` | `enabled`, `hover`, `focus`, `pressed`, `disabled` (when `interactive`) | `enabled` |

## Layout

| Property | Token |
|---|---|
| Corner radius | `shape/large` (16) |
| Padding | `space/4` (16) |
| Content gap | `space/2` (8) |
| Border (`outlined`) | `stroke/thin` `outline-variant` |
| Elevation (`elevated`) | `elevation/1` |

## Colors

| Variant | Container | Border | Text |
|---|---|---|---|
| `elevated` | `surface-container-low` | none | `on-surface` (secondary text `on-surface-variant`) |
| `filled` | `surface-container-highest` | none | `on-surface` (`on-surface-variant`) |
| `outlined` | `surface` | `stroke/thin` `outline-variant` | `on-surface` (`on-surface-variant`) |

## States (`interactive` only)

| State | Visual |
|---|---|
| `enabled` | as above |
| `hover` | State layer in `on-surface` at `state/hover` (0.08). |
| `focus` | State layer at `state/focus` (0.10); focus ring `stroke/thick` `primary`, offset `stroke/thick`. |
| `pressed` | State layer at `state/pressed` (0.10). |
| `disabled` | Content in `on-surface` at `state/disabled-content` (0.38); `filled` container at `state/disabled-container` (0.12); `outlined` border in `outline` at `state/disabled-container`. |

## Do

- Use `Card` to group scannable items, settings blocks, or dashboard metrics.

## Don't

- Don't nest `elevated` cards inside `elevated` cards.
