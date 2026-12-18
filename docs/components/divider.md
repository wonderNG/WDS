# Divider

A thin line that separates content, horizontally or vertically.

## Status

| Figma | Code |
|---|---|
| not yet | React (initial) |

## Props

| Prop | Values | Default |
|---|---|---|
| `orientation` | `horizontal`, `vertical` | `horizontal` |
| `inset` | boolean (horizontal only) | false |

## Layout and colors

| Property | Token |
|---|---|
| Thickness | `stroke/thin` |
| Color | `outline-variant` |
| Inset (start side) | `space/4` |
| Vertical length | fills its container; minimum `space/6` |

No states.

## Do

- Use sparingly; prefer spacing to separate groups.
- Use `inset` between list items that have a leading icon or avatar.

## Don't

- Don't use `outline` for dividers; it is reserved for control borders.

## Accessibility

- A decorative divider is hidden from assistive technology; a meaningful one has `role="separator"`.
