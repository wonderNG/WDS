# Radio

A control for choosing exactly one option from a group. Two values, six states.

## Status

| Figma | Code |
|---|---|
| built (named "Radiobox" in Figma; rename to "Radio") | React (initial) |

## Anatomy

A circle with a filled dot when selected, and a `state-layer` that fills the circle, above the content, clipped to its shape. The label is not part of this component; a radio with label is a separate molecule (planned).

## Props

| Prop | Values | Default |
|---|---|---|
| `checked` | `unchecked`, `checked` | `unchecked` |
| `state` | `enabled`, `hover`, `focus`, `pressed`, `disabled`, `error` | `enabled` |

## Layout

| Property | Token |
|---|---|
| Circle size | `space/5` (20) |
| Dot size | `space/3` (12) (Material uses 10, which isn't on the spacing scale) |
| Border width | `stroke/thin` |
| Shape | `shape/full` |

## Colors

| `checked` | Fill | Border | Dot | State layer color |
|---|---|---|---|---|
| `unchecked` | none | `primary` | none | `primary` |
| `checked` | none | `primary` | `primary` | `primary` |

## States

| State | Behavior |
|---|---|
| `enabled` | State layer at 0. |
| `hover` | State layer at `state/hover`. |
| `focus` | State layer at `state/focus`, plus a `primary` ring, width `stroke/thick`, offset `stroke/thick`, outside the circle. |
| `pressed` | State layer at `state/pressed`. |
| `disabled` | No state layer. Fill: `on-surface` at `state/disabled-container`. Border and dot: `on-surface` at `state/disabled-content`. |
| `error` | Border and dot become `error`; state layer and focus ring use `error`. |

A checked radio must always show its dot, in every state, including disabled.

## Do

- Use in groups of two to five options where only one can be chosen.
- Preselect a sensible default when one exists.

## Don't

- Don't use a single radio on its own; use a checkbox or a switch.
- Don't use only color to show an error; add a message for the group.

## Accessibility

- The visible circle is 20px. Extend the hit area to at least 44–48px (include the label).
- Group radios under a shared label and expose them as a radio group; arrow keys move the selection.
