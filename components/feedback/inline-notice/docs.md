An Inline Notice stands between other content, such as the fields of a [Modal](/components/modal) or the rows of a [Settings Category](/components/settings-category). It is as wide as its parent.

For the bar across the top of the window, use a [Notice](/components/notice). For a short message that goes away again, use a [Toast](/components/toast).

## Inline Notice Variants

| Name | Used for |
|---|---|
| `info` | Something that is good to know |
| `success` | Something that worked |
| `warning` | Something to be careful with |
| `danger` | Something that went wrong |

## Content

The children can hold links and a list. Links are underlined, and the items of a `ul` get bullets.

For `actions`, use a [Button](/components/button) with `size="sm"`.

## Examples

### basic: Variants

### actions: Actions and a Close Button

With a close button, the action is always under the text. Set `hidden` in `onClose` to fade out the notice and collapse its row.

### streamer-mode: Narrow Notice

There is no room beside the text here, so the button moves under it.
