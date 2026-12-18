# Select

A single-line picker for choosing one option from a `Menu`. Composes `Text field` (`filled` or `outlined`) with a trailing dropdown chevron and an attached `Menu`.

## Status

| Variant | Figma | Code |
|---|---|---|
| `filled`, `outlined` | not yet | React (initial) |

## Anatomy

- **Field container**: identical to `Text field` (`filled` or `outlined`, `space/14` height, `shape/large` corners).
- **Label**: rests inside when no value is selected; raises above when a value is selected or focused.
- **Selected value text**: single-line text in `type/body-large`.
- **Leading icon** (optional): decorative icon (`space/6`, 24px).
- **Trailing chevron**: dropdown arrow (`space/6`, 24px) that rotates 180° when open.
- **Supporting text** (optional): helper or error message below the field.
- **Menu**: `Menu` anchored below the field (`space/1` gap), matching at least the field's width.

## Props

| Prop | Values | Default |
|---|---|---|
| `variant` | `filled`, `outlined` | `outlined` |
| `state` | `enabled`, `hover`, `focus`, `error`, `disabled` | `enabled` |
| `open` | boolean | `false` |
| `label` | text | "Label" |
| `value` | text (selected option) | empty |
| `supporting-text` | text | none |
| `icon-leading` | boolean, icon | off |

The React adapter also accepts `name`, `required`, `defaultValue`, `on-value-change(value)`, and `on-open-change(open)`. It renders the documented `Menu` and submits the selected value through a hidden form input when `name` is set. `value` makes selection controlled; `defaultValue` sets its initial value.

## Layout

Inherits all layout tokens from `Text field` (`docs/components/text-field.md`), plus:

| Property | Token |
|---|---|
| Menu top offset | `space/1` (4) |
| Trailing chevron size | `space/6` (24) |
| Label and chevron transition | `motion/duration/fast` |

## Colors & States

Inherits all colors and states (`enabled`, `hover`, `focus`, `error`, `disabled`) from `Text field` (`docs/components/text-field.md`). When `open` is `true`, the field displays its `focus` visual state (`stroke/thick` `primary`, or `error` if invalid).

## Do

- Reuse `Menu` (`docs/components/menu.md`) for the option list; mark the active option `selected`.
- Support keyboard navigation (Enter/Space to open, Arrow keys to move, Escape to close).

## Don't

- Don't invent a separate field style for `Select`; keep it visually identical to `Text field`.
