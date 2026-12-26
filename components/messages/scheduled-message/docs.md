A Scheduled Message shows when and where Discord will send your message, with buttons to send it now, edit it, change the time or cancel it.

Put the [Message](/components/message) inside it, written as it will look once it is sent.

## Where It Goes

```tsx
<ScheduledMessage name="general" icon="text" subtext="Game Night" time="December 26, 2026 at 8:00 PM">
  <Message user={neo} time="8:00 PM" content="Doors open now, come in!" />
</ScheduledMessage>
```

| Place | Fields |
|---|---|
| A channel | `icon="text"`, the server in `subtext`, and the server picture in `iconUrl` |
| A person | `type="direct-message"` and their picture in `iconUrl` |
| A group | `type="direct-message"`, `iconUrl`, and the number of members in `subtext` |

Always set `iconUrl` with `direct-message`. Only a server has initials to show in its place.

## Scheduled Message Actions

`onAction` is called with the name of the button.

| Name | Button |
|---|---|
| `send` | Send now |
| `edit` | Edit message |
| `reschedule` | Edit schedule time |
| `cancel` | Cancel scheduled message |

When the channel was deleted, use `ScheduledMessageUnavailable` in place of the whole entry. It only has the button to cancel.

## Examples

### basic: List of Scheduled Messages
