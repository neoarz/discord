Discord shows posts in forum and media channels in place of a chat. Place them below each other for a list, or set `layout="gallery"` and place them in a grid.

The tags are the ones of [Forum Tag](/components/forum-tag), and the emoji at the bottom is one of [Reactions](/components/reactions).

## List and Gallery

Some fields look different in the two layouts, or work in only one of them.

| Field | List | Gallery |
|---|---|---|
| `images` | The first one, small at the right | Up to four, and the number of the others |
| `content` | One line after the name | Only without a picture, in a box of its own |
| `typingUsers` | In place of `time` | After the number of messages |
| `type` and `mediaType` | Not used | The shape of the pictures, and the sign on them |

In a gallery, a post without `images` and without `content` says "Original message was deleted".

## Hidden Messages

Set `state` when the first message cannot be shown.

| State | Text |
|---|---|
| `blocked` | Post contains a blocked message |
| `ignored` | Post contains an ignored message |
| `deleted` | Original message was deleted |

A `blocked` post in the list also hides the name of its author and its picture.

To hide only the picture, set `spoiler` or `sensitive`. Both blur it: the first draws an eye over it, the second a warning sign.

## Tags Alone

`ForumPostTags` draws only the row of tags, with the same `tags`, `pinned` and `filteredTags`. Set `raised` to place it on top of a picture.

```tsx
<ForumPostTags tags={[{ name: 'Strategy' }]} pinned />
```

## Examples

### basic: List

### gallery: Gallery

The first two are posts of a forum. The other two are posts of a media channel, which has wider pictures.

### states: States

More tags than fit, a post that is open beside the list, a picture behind an age check, and the three kinds of hidden messages.
