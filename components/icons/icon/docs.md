An Icon draws one of the icons Discord uses in its interface. Many components take the name of an icon in a field such as `icon`, so you often do not need this component itself.

It has the color of the text around it. Set a text color in `className` to change it. For the usual standalone icon color in Discord, use `className="text-dc-interactive-icon"`.

```tsx
<Icon name="bell-slash" size={16} className="text-dc-text-muted" />
```

A few icons have a color of their own, such as `connection-fine` and `spotify-brand`. A text color replaces that too. Logos in several colors, such as `google-play` and `minecraft`, always keep them.

## Find a Name

Point at an icon above to see its name. Your editor also lists all names when you type `name`. In code, `ICON_NAMES` has all of them, and `isIconName` tells you if a text is one.

## Icons and Screen Readers

Screen readers skip an icon. If it stands alone in a button, give the button a label. [Button](/components/button) does this with its `label`.

## Examples

### all: All Icons

Logos that are only black or white are gray here, so that they can be seen on every theme.
