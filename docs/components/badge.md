# Badge

A small dot or count placed on top of another element to show something new or unread.

## Status

| Figma | Code |
|---|---|
| not yet | React (initial) |

## Props

| Prop | Values | Default |
|---|---|---|
| `type` | `dot`, `count` | `count` |
| `value` | number (shown as `99+` above 99) | 1 |
| `tone` | `error`, `primary` | `error` |

## Layout and colors

| Property | Token |
|---|---|
| Dot size | `space/2` (8) |
| Count height and minimum width | `space/4` (16) |
| Count horizontal padding | `space/1` (4) |
| Shape | `shape/full` |
| Count text | `type/label-small` |
| `error` | fill `error`, text `on-error` |
| `primary` | fill `primary`, text `on-primary` |

Placement: top-right corner of the host, inset by `space/1`. No states.

## Do

- Use a dot when only "something is new" matters; use a count when the number matters.

## Don't

- Don't use a badge for a status label; use a Tag.
- Don't show more than three characters.

## Accessibility

- A badge has no meaning on its own. Put the information in the host's label, for example "Notifications, 3 new".
