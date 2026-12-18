# Text area

A multi-line Text field. Same variants, states and colors as Text field; the differences are below.

## Status

| Figma | Code |
|---|---|
| not yet | React (initial) |

## Props

Same as Text field (`variant`, `state`, `text-configuration`, `label`, `value`, `supporting-text`), plus:

| Prop | Values | Default |
|---|---|---|
| `rows` | number of visible lines | 4 |
| `counter` | boolean (character count in the supporting text row) | false |

No leading or trailing icons. The error state uses color and the message; there is no trailing error icon.

## Layout (differences from Text field)

| Property | Token |
|---|---|
| Minimum height | `rows` x `font/line-height/24` plus vertical padding |
| Vertical padding | `space/4` |
| Resting label | at the first line, top-aligned (not vertically centered) |
| Raised label | `outlined`: on the top border; `filled`: above the text, with the text pushed down by `space/5` |
| Resize | vertical only |
| Counter | `type/body-small`, `on-surface-variant`, right-aligned in the supporting text row |

Everything else (radius `shape/large`, colors, states, focus indicator) is identical to `text-field.md`.

## Do

- Use for free text longer than a sentence, such as notes or descriptions.
- Show the counter when there is a limit, and say the limit in the supporting text.

## Don't

- Don't use it for short values; use a Text field.
- Don't disable resizing without a reason.

## Accessibility

- Same as Text field. Announce the remaining characters politely, not on every keystroke.
- The visible counter updates as the user types; its screen-reader announcement updates on blur so it does not interrupt typing.
