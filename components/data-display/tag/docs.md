A Tag is a small box with a word: a person, a role, a game or a filter. In a [Select](/components/select) or [Combobox](/components/combobox) with several choices, each choice is a Tag.

For several tags that people can select or remove, use a [Tag Group](/components/tag-group). It keeps the selection and handles the arrow keys. For the tags of a forum, use a [Forum Tag](/components/forum-tag).

## Clicks

A Tag is plain text until you give it a handler.

| Set | What people can do |
|---|---|
| Neither | Nothing. It is a label |
| `onClick` | Click the whole tag |
| `onRemove` | Click the button at the end |
| Both | Click the tag, or the button at the end |

It does not keep a selection. Change `selected` yourself in `onClick`.

## Examples

### basic: Sizes

From the top: `xs`, `sm` and `md`.
