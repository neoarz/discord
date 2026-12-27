Apps use a Thumbnail for an avatar or a cover. The picture is cut to fill the square.

Place it in the `accessory` or `leading` field of a [Section](/components/section). For larger pictures, use a [Media Gallery](/components/media-gallery).

## Thumbnail Sizes

| Name | Pixels |
|---|---|
| `sm` | 40 |
| `md` | 60 |
| `lg` | 85 |
| `auto-lg` | 85, or 60 in a narrow message |
| `auto-md` | 60, or 40 in a narrow message |

A message is wide above 480 pixels, when enough room is left for the text.

## Alt Text

The `description` is read by screen readers. Set `showAlt` to also draw an ALT button that opens it. Discord allows up to 1024 characters.

`ThumbnailNotFound` is what a Thumbnail or a Media Gallery draws when the URL is empty. A picture with a URL that fails to load shows a loading error instead.

## Examples

### basic: Thumbnails in Sections
