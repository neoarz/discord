An Image Upload shows the picture that is used now and opens the file window when you click it. Discord uses it for the icon and the banner of a server, and for the icon of a role.

It previews a picture after decoding it. An unreadable file leaves the old picture in place and shows an error unless you handle it in `onImageError`. Take the file from `onSelect`.

```tsx
<ImageUpload image="/icon.png" hint="Change Icon" removable onSelect={upload} onRemove={removeIcon} />
```

## Before There Is a Picture

- A square starts without a corner icon. Set `showIcon` to add it. With `name`, it shows the first letters in white and has no background, so place it on a color
- A banner has a blue and purple gradient
- A disabled banner is gray

## Examples

### basic: Squares and Banners
