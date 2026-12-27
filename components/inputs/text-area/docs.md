A Text Area is for longer text, such as a reason or the text of a profile. For one line, use a [Text Input](/components/text-input).

Place it inside a [Field](/components/field) in Discord's own windows, or an [App Field](/components/app-field) in a form that an app opens. It takes everything a normal `textarea` does. Set `aria-invalid` to draw it in red.

## Height

It is 3 lines tall unless you set `rows`, and longer text scrolls. With `autosize` it grows with the text, from `rows` to `maxRows`, which defaults to 15.

## App Form Limits

Discord checks these limits when an app opens a form. This component also draws longer texts.

| Field | Limit |
|---|---|
| `placeholder` | 100 characters |
| `defaultValue` | 4000 characters |
| `maxLength` | 4000 |

## Examples

### basic: Empty and Filled

### character-count: Character Count

The count grows as you type. Set `maxLength` to show the limit beside it.
