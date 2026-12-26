A User Profile Popout is what opens when you click a name or picture, such as in a [Message](/components/message) or a [Member List](/components/member-list). It is drawn right where you place it. To open it with a click, make it the `content` of a [Popout](/components/popout).

```tsx
<Popout content={<UserProfilePopout user={neo} username="neoarz" />}>
  <button type="button">neo</button>
</Popout>
```

Only `user` and `username` are needed. Everything else appears when you set it.

## Friend Button

`friendship` picks the round button on the banner:

| Value | Button |
|---|---|
| `none` | Add Friend |
| `friend` | Friend |
| `sent` | Outgoing Friend Request |
| `received` | Incoming Friend Request, with a box to accept or ignore it |
| `game-friend` | Game Friend, for someone you are friends with in a game |
| `game-sent` | Outgoing Game Friend Request |
| `game-received` | Incoming Game Friend Request |

## Colors

Set `colors` for a Nitro profile. The first color decides if the text is light or dark, in every theme of Discord. Write both as six digits, such as `#7a2f8f`. Short colors and names do not work.

A `nameStyle` on the `user` takes the effects of a [Display Name](/components/display-name#display-name-effects).

## Blocked and Ignored People

With `hidden`, a question stands in the place of the profile. A click on Yes, show profile draws the profile and calls `onShow`. For someone you ignored there is also Don't show this again, which calls `onDontShowAgain` too.

## More Menu

Give a [Context Menu](/components/context-menu) to `moreMenu`, and the three dots on the banner open it.

```tsx
moreMenu={<ContextMenu><ContextMenuItem>Block</ContextMenuItem></ContextMenu>}
```

## Clicks

`onOpenProfile` is called by the picture, the names and View Full Bio, which open the full profile in Discord. `onSend`, `onCommand` and `onRemoveRole` get what was sent or clicked. All other buttons call `onAction` with their name:

| Action | Button |
|---|---|
| `friend` | The friend button |
| `more` | The three dots, which also open `moreMenu` |
| `mod-view` | Open in Mod View |
| `note` | The note beside the name |
| `badge` | A badge |
| `edit-badges` | The pencil of your own badges |
| `all-badges` | The number of badges that do not fit |
| `mutual-friends`, `mutual-servers` | The two parts of the line under the names |
| `add-role` | The plus after the roles |
| `edit-profile` | Edit Profile |
| `emoji` | The face in the message field |

The buttons in the `activity` have an `onAction` of their own.

## Examples

### basic: Someone Else

### own: Your Own Profile

With `editable` and `editableRoles`.

### app: App

Apps have a tag after their name, a button to add them and their commands.

### custom-theme: Nitro Colors

A dark and a light pair of colors. The first profile also has an `effect` over it, which fades while you point at the profile.

### hidden: Blocked and Ignored
