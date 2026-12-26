A Badge List stands beside the username on a profile. A [User Profile Popout](/components/user-profile-popout) and a [User Profile Sidebar](/components/user-profile-sidebar) draw it for you from their `badges`.

Point at a badge to see its large picture, title and description.

## More Badges Than Fit

The list draws every badge you give it. To show only some, pass those in `badges` and the total in `count`. The rest becomes a number.

```tsx
<BadgeList badges={badges.slice(0, 2)} count={7} />
```

This draws two badges and "+5".

## Badge Pictures

Import Discord's badges from `discord-ui/assets/badges`, such as `discord-ui/assets/badges/nitro`:

| Pictures | For |
|---|---|
| `nitro`, `nitro-bronze`, `nitro-silver`, `nitro-gold`, `nitro-platinum`, `nitro-diamond`, `nitro-emerald`, `nitro-ruby`, `nitro-opal` | Nitro, by how long someone has it |
| `boost-1` to `boost-9` | Boosting a server, by how long |
| `account-age`, `game-time`, `game-variety`, `streaming`, `gifting` | What someone did on Discord. These badges have many levels, and each picture shows one of the highest |
| `quest`, `orbs` | A finished quest, and the badge from the Orbs shop |
| `bravery`, `brilliance`, `balance`, `hypesquad` | HypeSquad and its houses |
| `early-supporter`, `legacy-username` | Nitro in the early days, and an old name with a number |
| `active-developer`, `verified-developer`, `bug-hunter-1`, `bug-hunter-2` | Developers and bug hunters |
| `staff`, `partner`, `moderator` | People at Discord, partners and moderators |
| `app-commands` | An app with commands |

## Examples

### basic: States

From top to bottom: all badges, two of seven, your own with the pencil, your own with a new badge, your own without badges, and the badges of an app.
