# Checkbox

A control for selecting zero, one or several options. Three values (`unchecked`, `checked`, `indeterminate`), six states.

## Status

| Figma | Code |
|---|---|
| built | React (initial) |

## Anatomy

A square box with an optional icon (check or dash) centered inside, and a `state-layer` that fills the box, above the content, clipped to its shape. The label is not part of this component; a checkbox with label is a separate molecule (planned).

## Props

| Prop | Values | Default |
|---|---|---|
| `checked` | `unchecked`, `checked`, `indeterminate` | `unchecked` |
| `state` | `enabled`, `hover`, `focus`, `pressed`, `disabled`, `error` | `enabled` |
| `icon` | instance swap | check (dash when `indeterminate`) |

## Layout

| Property | Token |
|---|---|
| Box size | `space/5` (20) |
| Icon size | `space/4` (16) |
| Corner radius | `shape/extra-small` |
| Border width | `stroke/thin` |

## Colors

| `checked` | Fill | Border | Icon | State layer color |
|---|---|---|---|---|
| `unchecked` | none | `primary` | none | `primary` |
| `checked`, `indeterminate` | `primary` | none | `on-primary` | `on-primary` |

## States

| State | Behavior |
|---|---|
| `enabled` | State layer at 0. |
| `hover` | State layer at `state/hover`. |
| `focus` | State layer at `state/focus`, plus a `primary` ring, width `stroke/thick`, offset `stroke/thick`, outside the box. |
| `pressed` | State layer at `state/pressed`. |
| `disabled` | No state layer. Fill: `on-surface` at `state/disabled-container`. Border and icon: `on-surface` at `state/disabled-content`. |
| `error` | Border (`unchecked`) or fill (`checked`, `indeterminate`) become `error`; icon is `on-error`; state layer and focus ring use `error`. |

The state layer sits inside the box (no larger halo).

## Do

- Use for independent options and for "I agree" confirmations.
- Use `indeterminate` only for a parent checkbox whose children are partly selected.
- Pair every checkbox with a visible label.

## Don't

- Don't use a checkbox for an immediate on/off setting; use a switch.
- Don't use only color to show an error; add a message.

## Accessibility

- The visible box is 20px. Extend the hit area to at least 44–48px (include the label in the clickable area).
- Expose the checked, unchecked and mixed states to assistive technology.
