An Image Upload shows the picture that is used now and opens the file window when you click it. Discord uses it for the icon and the banner of a server, and for the icon of a role.

It shows a chosen picture right away, but uploads nothing by itself. Take the file from `onSelect`.

```tsx
<ImageUpload image="/icon.png" hint="Change Icon" removable onSelect={upload} onRemove={removeIcon} />
```

## Before There Is a Picture

- A square is an empty box. With `name`, it shows the first letters in white and has no background, so place it on a color
- A banner has a blue and purple gradient
- When it is `disabled`, both are gray

## Examples

### basic: Squares and Banners
