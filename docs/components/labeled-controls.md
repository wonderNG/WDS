# Controls with labels

A checkbox, radio or switch combined with its label and optional supporting text. This is the form you use in practice; the bare controls are its parts.

## Status

| Figma | Code |
|---|---|
| not yet | React (initial) |

## Props

| Prop | Values | Default |
|---|---|---|
| `control` | `checkbox`, `radio`, `switch` | `checkbox` |
| `position` | `leading` (control before the label), `trailing` (control at the far end) | `leading` for checkbox and radio, `trailing` for switch |
| `label` | text | "Label" |
| `supporting-text` | text | none |
| `state` | `enabled`, `error`, `disabled` (plus the control's own hover, focus, pressed) | `enabled` |

The control keeps its own props (`checked` and so on); see its spec.

## Layout

| Property | Token |
|---|---|
| Minimum row height | `space/12` (48) |
| Vertical padding | `space/3` |
| Gap between control and text | `space/3` |
| Label | `type/body-large`, `on-surface` |
| Supporting text | `type/body-medium`, `on-surface-variant` |
| Alignment | `leading`: control centered on the first line; `trailing`: vertically centered, text on the left |

The whole row is the hit area. Hovering or pressing anywhere on the row drives the control's state layer.

## States

- `error`: the control goes to its error state and the supporting text becomes `error`. Use the supporting text to say what is wrong.
- `disabled`: label and supporting text use `on-surface` at `state/disabled-content`; the control is disabled.

## Groups

- Radios always come in a group of two to five with a shared name, a group label, and one selected by default where possible.
- Switch rows in a settings list are separated by a Divider.
- A group error message goes under the whole group, not under one option.

## Do

- Label what the control does, not its state ("Email notifications", not "On").

## Don't

- Don't make only the control clickable; the label must be part of the hit area.

## Accessibility

- Use a real label associated with the control. Radios are exposed as a radio group with a name.
