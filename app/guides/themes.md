Discord has four themes. Components take theirs from the closest element with `data-discord-theme`.

## Choose a Theme

Set it on the page.

```html
<html data-discord-theme="dark">
```

You can set it on any other element too. Only what is inside that element changes, so one page can show several themes.

```tsx
<div data-discord-theme="light">
  <Message user={neo} time="11:31 AM" content="hello" />
</div>
```

## Theme Names

| Name | In Discord | Look |
|---|---|---|
| `light` | Light | White |
| `ash` | Ash | Medium gray |
| `dark` | Dark | Dark gray |
| `onyx` | Onyx | Black |

## Use the Colors

The components take their colors from variables, and Tailwind has a class for each. Use them for your own elements, and they follow the theme.

```tsx
<div className="bg-dc-background-base-lower text-dc-text-strong">
  <p className="text-dc-text-muted">Muted text</p>
</div>
```

| Class | Used for |
|---|---|
| `bg-dc-background-base-lower` | The background of a chat |
| `bg-dc-background-base-lowest` | The background around it, such as the server list |
| `text-dc-text` | Normal text |
| `text-dc-text-strong` | Names and headings |
| `text-dc-text-muted` | Times and hints |
| `border-dc-border-subtle` | Lines between areas |
