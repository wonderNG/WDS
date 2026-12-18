# Table

A structured grid for displaying and comparing tabular data, with optional row selection (`Checkbox`) and hover state layers.

## Status

| Part | Figma | Code |
|---|---|---|
| `table` | not yet | React (initial) |

## Anatomy

- **Container**: `shape/large` (`16px`) bordered surface (`stroke/thin` `outline-variant`, `surface` background, `overflow: hidden`).
- **Header row**: `surface-container-low` background, `type/label-medium` labels in `on-surface-variant`, `space/12` (48px) height.
- **Body rows**: `space/12` (48px) or `space/14` (56px) height separated by `stroke/thin` `outline-variant` bottom borders, `type/body-medium` cell text in `on-surface` (secondary metadata in `on-surface-variant`).
- **Selection** (optional): leading `Checkbox` column; selected rows tint with `secondary-container` / `on-secondary-container` or `primary` at `state/hover`.

## Props

| Prop | Values | Default |
|---|---|---|
| `selectable` | boolean | `false` |
| `density` | `default` (`space/14`), `compact` (`space/12`) | `default` |

## Layout

| Property | Token |
|---|---|
| Outer corner radius | `shape/large` (16) |
| Outer border | `stroke/thin` `outline-variant` |
| Cell horizontal padding | `space/4` (16) |
| Header height | `space/12` (48) |
| Body row height | `space/14` (56) / `space/12` (48) |

## Colors

| Part | Token |
|---|---|
| Header background | `surface-container-low` |
| Header text | `on-surface-variant` |
| Body background | `surface` |
| Body text | `on-surface` |
| Row hover overlay | `on-surface` at `state/hover` (0.08) |
| Selected row background | `secondary-container` |
| Row divider | `stroke/thin` `outline-variant` |

## Do

- Right-align numeric columns and left-align text columns.
- Reuse `Tag`, `Avatar`, and `Checkbox` inside cells rather than inventing custom cell badges.
