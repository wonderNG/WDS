# Icon button

A button with only an icon. Same four variants, five states and state-layer behavior as Button; circular.

## Status

| Size | Figma | Code |
|---|---|---|
| s, m, l | specified | React (initial) |

## Anatomy

A circular container with one centered icon and a `state-layer` that fills the container, above the content, clipped to the circle.

## Props

| Prop | Values | Default |
|---|---|---|
| `variant` | `standard`, `filled`, `tonal`, `outlined` | `standard` |
| `size` | `s`, `m`, `l` | `m` |
| `state` | `enabled`, `hover`, `focus`, `pressed`, `disabled` | `enabled` |
| `icon` | instance swap | any icon |

A toggle (`selected`) version is planned, not specified yet.

## Layout

The container is square, so width equals height.

| Property | s | m | l |
|---|---|---|---|
| Container (width = height) | `space/8` (32) | `space/10` (40) | `space/12` (48) |
| Icon size | `space/5` (20) | `space/6` (24) | `space/6` (24) |
| Corner radius | `shape/full` | `shape/full` | `shape/full` |

## Colors (enabled)

| Variant | Fill | Icon | Stroke | State layer color |
|---|---|---|---|---|
| `standard` | none | `on-surface-variant` | none | `on-surface-variant` |
| `filled` | `primary` | `on-primary` | none | `on-primary` |
| `tonal` | `secondary-container` | `on-secondary-container` | none | `on-secondary-container` |
| `outlined` | none | `on-surface-variant` | `stroke/thin` `outline` | `on-surface-variant` |

## States

Same recipe as Button.

| State | Behavior |
|---|---|
| `enabled` | State layer at 0. |
| `hover` | State layer at `state/hover`. |
| `focus` | State layer at `state/focus`, plus a `primary` ring, width `stroke/thick`, offset `stroke/thick`, outside the container. |
| `pressed` | State layer at `state/pressed`. |
| `disabled` | No state layer. Icon: `on-surface` at `state/disabled-content`. `filled` and `tonal`: fill is `on-surface` at `state/disabled-container`. `outlined`: stroke is `outline` at `state/disabled-container`. `standard`: no fill. |

## Do

- Use only for actions whose icon is universally understood (close, search, add, menu). Otherwise use a Button with a label.
- Always give it an accessible name (a tooltip or aria-label).

## Don't

- Don't use an icon button where the action isn't obvious without a label.
- Don't resize the icon independently of the container; use the size property.

## Accessibility

- The visible container is 32–48px. Extend the touch target to at least 44–48px without changing the visual size.
- An icon-only control has no visible text, so it must expose a label to assistive technology.
