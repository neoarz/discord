A User Profile Sidebar stands at the right of a direct message, beside the [Chat](/components/chat). It is 320 pixels wide and as tall as the element around it, so give that a height. The content scrolls when it does not fit.

Only `user` and `username` are needed. Everything else appears when you set it.

## Add More Cards

`widgets` stand above the activity and children below it. Use the parts of [User Profile](/components/user-profile) at size `md`:

```tsx
<UserProfileSidebar user={sam} username="sam.plays" widgets={<UserProfileGameCollection size="md" games={games} />}>
  <UserProfileVoiceActivity size="md" channel="Lounge" serverName="Game Night" users={[sam, neo]} />
</UserProfileSidebar>
```

## Colors

Set `colors` for a Nitro profile. The first color decides if the text is light or dark, in every theme of Discord. Write both as six digits, such as `#7a2f8f`. Short colors and names do not work.

A `nameStyle` on the `user` takes the effects of a [Display Name](/components/display-name#display-name-effects).

## Blocked and Ignored People

With `hidden`, a question stands in the place of the profile. A click on Yes, show profile draws the profile and calls `onShow`. For someone you ignored there is also Don't show this again, which calls `onDontShowAgain` too.

The profile then says that you blocked or ignored them.

## More Menu

Give a [Context Menu](/components/context-menu) to `moreMenu`, and the three dots on the banner open it.

```tsx
moreMenu={<ContextMenu><ContextMenuItem>Block</ContextMenuItem></ContextMenu>}
```

## Clicks

`onOpenProfile` is called by View Full Profile, the picture, the names and View Full Bio. `onCommand` gets the command you click. All other buttons call `onAction` with their name:

| Action | Button |
|---|---|
| `friend` | The friend button |
| `more` | The three dots, which also open `moreMenu` |
| `unignore` | Unignore, on the profile of someone you ignored |
| `note` | The note beside the name |
| `badge` | A badge |
| `all-badges` | The number of badges that do not fit |
| `mutual-friends`, `mutual-servers` | The two parts of the line under the names |

The buttons in the `activity` have an `onAction` of their own.

## Examples

### basic: Friend

With an activity, a game collection and a wishlist.

### custom-theme: Nitro Colors
