An Invite is the card under an invite link. There is one component for each kind of link. Place them inside a [Message](/components/message).

| Component | Used for |
|---|---|
| `Invite` | A server |
| `InviteGroup` | A group direct message |
| `InviteFriend` | A link to add someone as a friend |
| `InviteEvent` | An event of a server |
| `InviteChannel` | A voice channel or a stage |
| `InviteStream` | A stream to watch |
| `InviteTemplate` | A server template |
| `InviteExpired` | A link that no longer works, or one you could not accept |
| `InviteResolving` | Any link, while Discord looks it up |
| `InviteCounts` | Only the numbers of online and all members |

For a game or an activity, use an [Activity Invite](/components/activity-invite).

## Long Cards

A server card that is taller than 292 pixels is cut off, and opens when you click it. Set `defaultExpanded` to start with all of it.

## Event Buttons

People who are not members see Join. For members, set `joined`, and the button follows from `state`.

| State | Used for | Button for members |
|---|---|---|
| `scheduled` | An event that is still to come | Interested |
| `soon` | An event that is about to start | Interested |
| `live` | An event that is going on | Join, or View Details for an `external` place |
| `over` | An event that has ended | Event is over, turned off |
| `canceled` | An event that was called off | Event is over, turned off |

`state` does not change the text of `time`, so write both to match.

## Examples

### basic: Server

The same server twice. The first has a community badge and a server tag. The second is open, with the games people play there and the roles you get. It has no badge, so its boosts draw a gem.

### groups: Groups and Friends

### events: Events

### channels: Voice Channels and Streams

The second stream is one you watch already, and the last one has ended.

### server-template: Server Templates

### not-working: Links That Do Not Work

An expired invite as others see it, the same one as its sender sees it, a server that is full, and a link that is still loading.
