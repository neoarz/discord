Discord uses this card on the Discover page, and beside an app for its support server.

Click the card to open the server. The top corner of an `lg` card calls `onPreview` separately. Its width is the width of its place, except in `sm`, which is always 200 pixels wide.

Give every server an `iconUrl`. Discord draws a thin empty frame in an `lg` card without one.

While the servers load, draw a ServerCardSkeleton for each card. It has the height of an `lg` card.

## Badge

The sign before the name is a [Server Badge](/components/server-badge#server-badge-types).

An `lg` card with `hub` or `verified-hub` gets the Student Hub picture when you set no `image`.

## Student Hubs

`ServerCardJoinHub` is the last card on the Student Hubs page. It offers to join the hub of your school. Its text is fixed, and `joined` changes it for someone who is already in a hub.

## Examples

### basic: Discover

### sizes: Sizes and Student Hubs

An `sm` card, a disabled one, an `md` card, and the two cards for joining a hub.
