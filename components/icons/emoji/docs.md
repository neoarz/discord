An Emoji draws a Unicode emoji with the pictures Discord uses, or a custom emoji from an image URL. It is a little larger than the text around it. Set a size in `className` to change that.

In a [Message](/components/message) or other [Markdown](/components/markdown) you do not need this component. Write the emoji in the text:

| Write | To get |
|---|---|
| `🔥` | An emoji |
| `<:fire\|🔥:>` | An emoji with its name as a tooltip |
| `<:capybara\|/images/emoji/capybara.png:>` | A custom emoji from an image URL |
| `<:lock:>` | An icon of Discord |

Trademark, copyright and registered signs stay as text.

## Where the Pictures Come From

The pictures of Unicode emoji are not part of the package. The browser loads them from `cdn.jsdelivr.net` while the page is open. If you are offline, or your page only allows pictures from its own address, they do not show. Allow that address, or use a custom emoji with your own picture.

## Name and Popout

Without a `name` you get only the picture. With one, it also has the tooltip with the name. Add a `popout` to open details on a click.

```tsx
<Emoji
  name="capybara"
  value="/images/emoji/capybara.png"
  popout={<EmojiPopout name="capybara" value="/images/emoji/capybara.png" description="This emoji is from Game Night." />}
/>
```

## Examples

### basic: Emoji in Messages
