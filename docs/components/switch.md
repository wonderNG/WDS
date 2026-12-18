# Switch

An immediate on/off setting. Two values, five states. There is no error state: a switch that must be on is a checkbox.

## Status

| Figma | Code |
|---|---|
| built | React (initial) |

## Anatomy

A pill-shaped track with a round thumb that sits on the left when off and on the right when on, and a `state-layer` over the track, clipped to its shape. The label is not part of this component; a switch with label is a separate molecule (planned).

## Props

| Prop | Values | Default |
|---|---|---|
| `checked` | `unchecked`, `checked` | `unchecked` |
| `state` | `enabled`, `hover`, `focus`, `pressed`, `disabled` | `enabled` |

## Layout

| Property | Token |
|---|---|
| Track | `space/16` (64) wide, `space/8` (32) high (Material is 52 x 32) |
| Thumb | `space/6` (24), the same size on and off (Material grows it when pressed and shrinks it when off) |
| Corner radius | `shape/full` |
| Track border (`unchecked`) | `stroke/thin` |

## Colors

| `checked` | Track | Border | Thumb | State layer color |
|---|---|---|---|---|
| `unchecked` | `surface-container-highest` | `primary` | `outline` | `on-surface` |
| `checked` | `primary` | none | `on-primary` | `on-primary` |

## States

| State | Behavior |
|---|---|
| `enabled` | State layer at 0. |
| `hover` | State layer at `state/hover`. |
| `focus` | State layer at `state/focus`, plus a `primary` ring, width `stroke/thick`, offset `stroke/thick`, outside the track. |
| `pressed` | State layer at `state/pressed`. |
| `disabled` | No state layer. Track: `on-surface` at `state/disabled-container`. Border and thumb: `on-surface` at `state/disabled-content`. |

The unchecked thumb keeps the same color in every state; the state layer carries the feedback.

## Do

- Use for settings that apply immediately, without a Save button.
- Label what the switch turns on, not the state ("Email notifications", not "On").

## Don't

- Don't use a switch for a choice that needs confirmation; use a checkbox with a button.
- Don't rely on color alone: position of the thumb also shows the state.

## Accessibility

- The visible track is 32px high. Extend the hit area to at least 44–48px.
- Expose it as a switch with an on/off state to assistive technology.
