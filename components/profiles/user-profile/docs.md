User Profile is the surface of a profile, with parts to fill it. To draw a whole profile, start with a [User Profile Popout](/components/user-profile-popout) or a [User Profile Sidebar](/components/user-profile-sidebar). They are made of these parts, and you can add more of them as children.

Use the parts yourself for the full profile, which has no component of its own.

## Put a Profile Together

```tsx
<UserProfile type="modal" colors={['#7a2f8f', '#1d3a8a']} className="px-12 pt-12">
  <UserProfilePanel header={<UserProfileHeader type="modal" user={neo} status="online" themed />}>
    <UserProfileNames user={neo} username="neoarz" badges={[]} size="lg" />
    <UserProfileSection title="Member Since" variant="subtle">
      <UserProfileMemberSince date="Mar 3, 2021" />
    </UserProfileSection>
  </UserProfilePanel>
</UserProfile>
```

- Give the User Profile and its header the same `type`
- Set `themed` on the header when the profile has `colors`

## Header Parts

| Part | Shows |
|---|---|
| `UserProfilePanel` | The card at the left of the full profile, with the header and everything below it |
| `UserProfileHeader` | The banner, picture and status dot |
| `UserProfileStatusBubble` | The status, in the `bubble` of the header |
| `UserProfileActionButton` | A round button, in the `actions` of the header |
| `UserProfileNames` | The name, username, pronouns, server tag and badges |
| `UserProfileEffect` | A picture over the profile. The User Profile adds it from `effect`, except for `modal` |

## Content Parts

| Part | Shows |
|---|---|
| `UserProfileSection` | A small heading with content below it |
| `UserProfileCard` | A lighter box, for content of your own |
| `UserProfileAbout` | The About Me text |
| `UserProfileProvisional` | In place of About Me, for someone who came from a game and has no account |
| `UserProfileMemberSince` | When they joined Discord and the server |
| `UserProfileConnections` | Their accounts on other services |
| `UserProfileNote` | A field for your note, up to 256 characters |
| `UserProfileCommands` | The most used commands of an app |
| `UserProfileCommand` | One command with its description, in the full profile |
| `UserProfilePermission` | Something an app can reach in a server |
| `UserProfileGameCollection` | The covers of up to four games |
| `UserProfileWishlist` | Up to three things from the shop |
| `UserProfileFriendRequest` | A box to accept or ignore a request |
| `UserProfileMessageField` | The field that sends a direct message |
| `UserProfileHidden` | The question before the profile of someone you blocked or ignored |
| `UserProfileHiddenNotice` | The line on that profile once it is shown |

## Activity Cards

| Part | Shows |
|---|---|
| `UserProfileActivity` | A game, song or video |
| `UserProfileVoiceActivity` | The voice channel or call they are in |
| `UserProfileStreamActivity` | The screen they share |

Buttons go inside the card, at size `sm`. Set `size` for the place of the card: `sm` in the popout, `md` in the sidebar and `lg` in the full profile.

The `label` of a User Profile Voice Activity also changes the card. "In a call" draws a phone and "In a stage" the icon of a stage. Neither of them shows a channel status.

A click calls `onAction` with the part that was clicked:

| Action | Part |
|---|---|
| `open` | The card, except at `lg` |
| `picture`, `title` | The picture and the text of a game |
| `more` | The three dots |
| `watch` | The preview of a stream |
| `channel`, `server` | The voice channel and its server |

## Activity Tags

New Player and the streak have fields of their own. Discord writes these other facts in the same row, which you add with `tags`:

| Icon | Text |
|---|---|
| `retry` | Returning after 3 months |
| `timer` | Marathon |
| `fire` | Trending |
| `star-shooting` | New Release |
| `trophy` | Most played, with the hours of this week, or Top Artist, with the number of tracks |
| `topics` | The season and episode of a show |

## Connection Logos

Import Discord's logos from `discord/assets/connections`, such as `discord/assets/connections/steam`:

`amazon-music`, `battle-net`, `bluesky`, `bungie-net`, `crunchyroll`, `domain` (a website), `ebay`, `epic-games`, `facebook`, `github`, `instagram`, `league-of-legends`, `letterboxd`, `mastodon`, `paypal`, `playstation-network`, `reddit`, `riot-games`, `roblox`, `samsung-galaxy`, `spotify`, `steam`, `tiktok`, `twitch`, `twitter`, `x`, `xbox`, `youtube`.

They are made for the white tile that the profile draws behind them.

## Examples

### basic: About, Activity and Connections

### activity-cards: Activity Card Sizes

The size `sm` at the left and `lg` at the right. The game at the right has a streak and `tags`.

### provisional-account: Provisional Account

This stands on the profile of someone who plays a game and has no Discord account yet.

### status-bubble: Status Bubbles

The last one is your own, without a status. Point at a bubble to see its buttons.
