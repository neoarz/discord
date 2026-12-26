The children of a Notice are its text. Keep it to one line, with a button after it.

Place it at the top of the window, across the full width. Discord now uses it for offers, and a [Global Banner](/components/global-banner) for warnings.

## Notice Variants

| Name | Used for |
|---|---|
| `success` | Green, for something that worked or can go on, such as joining a voice channel again |
| `neutral` | The color of the window, for something without a color of its own |
| `info` | Something to know |
| `warning` | Something that went wrong, such as a lost voice connection |
| `danger` | Something that does not work until you act |
| `brand` | Blurple, for a question or news from Discord |
| `streamer-mode` | The purple of Twitch, while Streamer Mode is on |
| `spotify` | The green of Spotify, for connecting an account |
| `nitro-basic` | The colors of Nitro Basic |
| `nitro-classic` | The colors of Nitro Classic |
| `nitro` | The colors of Nitro |

## Notice Buttons

Give `actions` one or two `NoticeButton`. They take the color of the text. For the less important of two, set `variant="link"`.

```tsx
<Notice
  variant="nitro"
  actions={
    <>
      <NoticeButton>Check it out</NoticeButton>
      <NoticeButton variant="link">Learn more</NoticeButton>
    </>
  }
>
  Enhance your Discord experience!
</Notice>
```

## Examples

### basic: Notices

### promotions: Offers and Accounts

The variants with colors of their own, some with an `icon`.
