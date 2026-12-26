Place a Global Banner above everything else in the window, across the full width. Its children are the message.

Discord shows one when Streamer Mode is on, when your voice connection is lost, or when your Nitro has ended. A thinner bar is the [Notice](/components/notice). For a message inside a page or window, use an [Inline Notice](/components/inline-notice).

## Global Banner Variants

| Name | Used for | Icon |
|---|---|---|
| `info` | Something to know, such as Streamer Mode | An information sign |
| `warning` | Something that went wrong, such as a lost voice connection | A warning sign |
| `danger` | Something that does not work until you act | An error sign |
| `success` | Something about voice, such as joining a channel again | A speaker |
| `promotion` | An offer, on a blurple gradient | None |
| `nitro` | An offer for Nitro, on its colors | None |

## Buttons

Give `actions` one or two [Buttons](/components/button) with `size="sm"`. Use `overlay-primary` for the first and `overlay-secondary` for the second. In an offer, use `expressive`.

```tsx
<GlobalBanner
  icon="stage"
  variant="success"
  actions={
    <>
      <Button variant="overlay-primary" size="sm">Accept</Button>
      <Button variant="overlay-secondary" size="sm">Decline</Button>
    </>
  }
>
  You have been invited to speak.
</GlobalBanner>
```

<Info>
The close button slides the banner away and then calls `onClose`. Remove the banner there.
</Info>

## Examples

### basic: Banners

### promotions: Offers

An icon, the Nitro colors, and a picture with a title.
