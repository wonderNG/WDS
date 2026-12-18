# Phone field

A unified single-container phone number input combining a country/dial-code selector (`Menu`) and a telephone number input inside one `Text field` (`filled` or `outlined`).

## Status

| Variant | Figma | Code |
|---|---|---|
| `filled`, `outlined` | not yet | React (initial) |

## Anatomy

- **Field container**: single `Text field` container (`filled` or `outlined`, `space/14` height, `shape/large` corners).
- **Country trigger**: leading button inside the container showing country code + dial code (e.g. `US +1`) and a compact chevron (`space/5`, 20px), opening a `Menu` of countries.
- **Separator**: vertical `Divider` (`stroke/thin` `outline-variant`, height `space/6`).
- **Phone input**: single-line `tel` input (`type/body-large`) with raised label above (always raised so it never collides with the country prefix).
- **Trailing icon** (optional): informational icon (e.g. error icon in `error` state).
- **Supporting text** (optional): helper or error message below the field.

## Props

| Prop | Values | Default |
|---|---|---|
| `variant` | `filled`, `outlined` | `outlined` |
| `state` | `enabled`, `hover`, `focus`, `error`, `disabled` | `enabled` |
| `country` | ISO code + dial code (e.g. `US +1`) | `US +1` |
| `label` | text | "Phone number" |
| `value` | text | empty |
| `supporting-text` | text | none |

The React adapter accepts `country-options` as `{ label, value, disabled? }[]` and `on-country-change(country)` to populate and handle the country `Menu`. Supply `country-options` to enable the country trigger; without options it is disabled.

## Layout

Inherits `Text field` container height (`space/14`), corners (`shape/large`), and supporting text (`type/body-small`, top gap `space/1`, left padding `space/4`), plus:

| Property | Token |
|---|---|
| Leading padding (country trigger side) | `space/3` (12) |
| Country trigger gap | `space/1` (4) |
| Country chevron size | `space/5` (20) |
| Country label | `type/body-medium` |
| Vertical divider height | `space/6` (24) |
| Gap around vertical divider | `space/3` (12) |
| Label | `type/body-small` (always raised) |
| Input text | `type/body-large` |

## Colors & States

Inherits all container, indicator, label, input text, error, and disabled tokens from `Text field` (`docs/components/text-field.md`).
- Country trigger text uses `on-surface` (`on-surface` at `state/disabled-content` when `disabled`), with a `on-surface` state layer (`shape/extra-small`) on hover/focus/pressed.
- Vertical separator uses `outline-variant` (`outline` at `state/disabled-container` when `disabled`).

## Do

- Keep the label raised so the country prefix (`US +1`) and placeholder never overlap the label.
- Reuse `Menu` (`docs/components/menu.md`) for the country picker list.

## Don't

- Don't render two separate fields side by side with competing labels and focus rings.
