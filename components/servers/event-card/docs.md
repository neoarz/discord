Place cards below each other for the events of a server. The whole card opens the event, and its buttons share it, mark you as interested or join it.

The card does not read a clock. Write `time` yourself, and set `state` when the event is about to start or is running.

## Event Card States

| State | Look |
|---|---|
| `scheduled` | A blue calendar |
| `new` | The New badge in place of the calendar |
| `soon` | The calendar and the time in blue |
| `live` | The calendar and the time in green, the people on stage, and a button to join |
| `over` | A clock in place of the calendar |
| `canceled` | A red calendar |

## Buttons

Which buttons the card has depends on the event and on what you may do. `onSelect` is called with the action.

| Action | Button | Shown when |
|---|---|---|
| `share` | Share | `shareable` is set |
| `copy-link` | Copy Link | `shareable` is not set |
| `interested` | Interested | The event is not `live` and you are not `visiting` |
| `join` | Join, Listen In or Go To Channel | The event is `live` and not `external` |
| `join-server` | Join Server | `visiting` is set |
| `start` | Start | `editable` and `canStart` before the event starts, unless canceled |
| `end` | End Event | A live external event with `editable` |
| `edit` | Three dots | Every list card |
| `confirm-age` | Confirm age | A Stage with `ageNotice="confirm"` |
| `location` | The name of the channel | The event is not `external` and not `locked` |

The card does not change by itself. Set `interested` or `joined` again after the action. `copy-link` does not copy anything either; it only shows "Copied" for a second.

## Repeating Events

Set `recurrence` for the line under the time, and `occurrences` for the list of dates at the bottom.

```tsx
<EventCard
  title="Friday Game Night"
  time="Fri Dec 25th · 8:00 PM"
  recurrence="Repeats every Friday"
  location="Game Table"
  occurrences={[{ time: 'Fri Dec 25th · 8:00 PM' }, { time: 'Fri Jan 1st · 8:00 PM', state: 'canceled' }]}
/>
```

`onSelectOccurrence` is called with the date you click, and `onMoreOccurrence` with the one whose three dots you click. The card does not load more dates by itself: add them to `occurrences` in `onExpand`. Set `expandable={false}` after the last date.

## Event Card Occurrence States

A date takes the same states as the card and draws the same signs. A `canceled` one also says Canceled at the right and cannot be clicked.

| State | Look |
|---|---|
| `scheduled` | A blue calendar |
| `new` | The New badge in place of the calendar |
| `soon` | The calendar and the time in blue |
| `live` | The calendar and the time in green |
| `over` | A clock in place of the calendar |
| `canceled` | A red calendar, and Canceled at the right |

## Parts of the Card

Use these to build the page of one event, such as in a [Modal](/components/modal).

- `EventCardStatus` is the icon with the time. It takes `time`, `endTime`, `startTime`, `state` and `recurrence`.
- `EventCardActions` is the row of buttons, without the three dots. It takes the fields named under [Buttons](#buttons), and `size` for its height.
- `EventCardSeries` is the list of `occurrences`. `onSelect` and `onMore` are called with the date you click. `onExpand` is called by the link below the list, which `expandable={false}` hides. `scrollable` gives the list a fixed height.
- `EventCardInterested` is the sentence "12 people are interested".

## Examples

### basic: Event

### states: States

A new event you can edit, one that starts soon, three that are live, and one in a server you have not joined.

### repeating: Repeating Event
