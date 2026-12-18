# Text field

A single-line text input with a label, optional icons and supporting text. Two variants: `filled` and `outlined`.

## Status

| Variant | Figma | Code |
|---|---|---|
| `filled`, `outlined` | specified | React (initial) |

## Anatomy

- **Container**: the field itself.
- **Label**: sits inside the field when empty and unfocused; moves up and shrinks when the field is focused or has a value.
- **Input text** (or placeholder).
- **Leading icon** (optional): decorative only (a plain icon, not interactive).
- **Trailing element** (optional): a plain icon when informational (for example the error icon), or an **Icon button** (variant `standard`, size `m`) when it does something (clear, show/hide password). The icon sits 12px from the edge (`space/3`); the Icon button's container extends slightly into that padding.

Icons belong to the Text field, not to a separate input element: they sit inside its container, change its padding and move the label, so the field owns them. Interactive trailing elements are instances of the existing Icon button, never new components.
- **Indicator**: `filled` has a line along the bottom edge; `outlined` has an outline around the whole container.
- **Supporting text** under the field (optional): helper or error message.
- **State layer** (`filled` only).

## Props

| Prop | Values | Default |
|---|---|---|
| `variant` | `filled`, `outlined` | `outlined` |
| `state` | `enabled`, `hover`, `focus`, `error`, `disabled` | `enabled` |
| `text-configuration` | `label`, `input-text` | `label` |
| `label` | text | "Label" |
| `value` | text (used when `text-configuration` is `input-text`) | empty |
| `supporting-text` | text | none |
| `icon-leading`, `icon-trailing` | boolean, icon | off |

`text-configuration` is `label` when the field shows only its label (resting, acts as the placeholder) and `input-text` when it shows the label raised above the typed text. In `focus` the label is always raised. 2 variants x 5 states x 2 configurations = 20 Figma variants.

## Layout

Deliberate departure from Material: fields use `shape/large` (16px) instead of `shape/extra-small` (4px), so they stand out and sit better beside pill-shaped buttons. Do not "correct" this back to 4px.

| Property | Token |
|---|---|
| Container height | `space/14` (56) |
| Horizontal padding | `space/4` (16); on a side with an icon: `space/3` (12) |
| Gap between icon and text | `space/4` (16) |
| Icon size | `space/6` (24) |
| Corner radius, `outlined` | `shape/large` (16) |
| Corner radius, `filled` | `shape/large` (16), all four corners |
| Label (resting) | `type/body-large` |
| Label (raised) | `type/body-small` |
| Input text | `type/body-large` |
| Supporting text | `type/body-small`, padding-left `space/4`, top gap `space/1` |
| Label transition | `motion/duration/fast` |

## Colors (enabled, empty)

| Part | `filled` | `outlined` |
|---|---|---|
| Container | `surface-container-highest` | none |
| Indicator | `stroke/thin` `on-surface-variant` along the bottom | `stroke/thin` `outline` around |
| Label | `on-surface-variant` | `on-surface-variant` |
| Input text | `on-surface` | `on-surface` |
| Icons | `on-surface-variant` | `on-surface-variant` |
| Supporting text | `on-surface-variant` | `on-surface-variant` |

## States

| State | `filled` | `outlined` |
|---|---|---|
| `enabled` | as above | as above |
| `hover` | State layer in `on-surface` at `state/hover`. | Outline becomes `on-surface`. |
| `focus` | Indicator becomes `stroke/thick` `primary`; label becomes `primary` and raises. | Outline becomes `stroke/thick` `primary`; label becomes `primary` and raises. |
| `error` | Indicator, label and supporting text use `error`; trailing error icon in `error`. Indicator is `stroke/thick` when focused. | Same, on the outline. |
| `disabled` | Container is `on-surface` at `state/disabled-container`; label, text, icons and supporting text are `on-surface` at `state/disabled-content`; no indicator. | No container; outline is `outline` at `state/disabled-container`; text and icons at `state/disabled-content`. |

Note: Material uses 4% for the disabled `filled` container. This system reuses `state/disabled-container` (12%) to stay on existing tokens.

## Do

- Always provide a label; don't rely on placeholder text alone.
- Say what's wrong and how to fix it in the supporting text of the error state.
- Use `outlined` as the default; use `filled` on a flat, low-contrast surface where an outline would be too light.

## Don't

- Don't show only color to signal an error; keep the error icon and the message.
- Don't use a very long label; it must fit on one line when raised.
- Don't place text fields side by side with different variants.

## Accessibility

- Every field needs a programmatically associated label (the visible label counts).
- Errors must be announced to assistive technology, not only shown.
- Disabled fields are non-focusable and non-editable.
