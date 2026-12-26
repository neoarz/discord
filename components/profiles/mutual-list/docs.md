A Mutual List has a row for each friend or server that you share with someone. Discord shows these lists on the full profile. The Mutual List Summary is the short line for the small profile, where it stands under the names.

A [User Profile Popout](/components/user-profile-popout) and a [User Profile Sidebar](/components/user-profile-sidebar) already draw the summary from `mutualFriends` and `mutualServers`.

## Parts

| Part | Use it for |
|---|---|
| `MutualList` | The box around the rows |
| `MutualListFriend` | A row for a friend |
| `MutualListServerItem` | A row for a server |
| `MutualListSkeleton` | Gray rows while the list loads |
| `MutualListEmpty` | The text in place of a list with no rows |
| `MutualListSummary` | One line with the number of friends and servers |

A server takes the badges of a [Server Badge](/components/server-badge#server-badge-types), and the [Nameplate](/components/nameplate) of a friend is drawn while you point at the row.

```tsx
<MutualList>
  <MutualListFriend user={neo} />
  <MutualListFriend user={sam} status="idle" />
</MutualList>
```

## Numbers in the Summary

The numbers come from the length of `friends` and `servers`. Set `friendCount` or `serverCount` if you do not want to list all of them. If both numbers are zero, nothing is drawn.

`mutualListLabel(2, 'Friend')` gives you the same words, "2 Mutual Friends", for a tab or heading.

A click on one of the two parts calls `onSelect` with `friends` or `servers`.

## Examples

### basic: Friends

Two summaries, then a list. The first row is drawn as if the pointer is over it.

### servers: Servers

The first two servers show the name that the person has there.

### states: Loading and Empty

