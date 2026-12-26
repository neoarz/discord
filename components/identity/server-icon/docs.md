A Server Icon stands for a server in the [Server List](/components/server-list), in an [Invite](/components/invite) and in many other places. Without a picture it shows the first letter of each word of the name.

## Shape and Size

- At 40 pixels, the icon has the shape Discord uses in the server list
- At any other size it is a circle. Pass a class such as `rounded-[9px]` for a square with round corners

The initials get smaller when there are more of them. Icons of 16, 20, 24, 30, 50, 64 and 100 pixels have their own sizes for them. At any other size they are scaled from the server list.

## Initials

Punctuation stays, as in Discord: `Game Night!` becomes `GN!`. Use `serverInitials` when you need the letters without the icon.

```tsx
import { serverInitials } from '@/components/discord/server-icon';

serverInitials('Game Night!'); // GN!
```

## Examples

### basic: Pictures, Initials and Sizes
