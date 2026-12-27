Discord has four themes. Components take theirs from the closest element with `data-discord-theme`.

## Choose a Theme

Set it on the page.

```html
<html data-discord-theme="dark">
```

You can also set a theme on part of a page. The theme leaves the background transparent. Give the chat its own background on an element inside the theme.

```tsx
<div data-discord-theme="light">
  <div className="bg-dc-background-base-lower">
    <Message user={neo} time="11:31 AM" content="hello" />
  </div>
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

Use the theme variables in your own CSS, for example `color: var(--dc-text-muted)`. With `discord/styles.css`, only the classes used by the components are included. They work on children of the theme element.

With Tailwind CSS and `discord/tailwind.css`, you can use a class for each color.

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
