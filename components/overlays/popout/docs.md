A Popout opens a panel beside a button and closes again with Escape, a click elsewhere, or when you scroll its button out of sight. Discord uses it for pinned messages, profiles and menus.

It only finds the place and moves the panel in. The panel can hold anything: a box with `POPOUT_CLASS`, a [Context Menu](/components/context-menu), a [Popover](/components/popover) or a [User Profile Popout](/components/user-profile-popout).

## Panel Look

A popout has no background of its own. Add the classes in `POPOUT_CLASS` to your box, and set its width and padding yourself.

```tsx
<Popout side="bottom" content={<div className={`${POPOUT_CLASS} w-60 p-4`}>In this channel</div>}>
  <Button size="sm">Who is here?</Button>
</Popout>
```

## Button

The popout is placed beside the first element in `children`. That can be a button in a [Tooltip](/components/tooltip), or an icon [Button](/components/button) with a `label`.

```tsx
<Popout content={menu}>
  <Button icon="settings" label="Settings" />
</Popout>
```

## Closing It

A click on an item of a [Context Menu](/components/context-menu) closes the popout. For your own button in the panel, give `content` a function, which gets `close`.

```tsx
<Popout content={(close) => <div className={`${POPOUT_CLASS} p-4`}><Button onClick={close}>Got it</Button></div>}>
  <Button>What is new?</Button>
</Popout>
```

`onOpenChange` tells you when it opens and closes. To decide that yourself, keep `open` in your own state and update it there. In your own component inside a popout, `usePopoutClose` gives you the same `close`.

## Examples

### basic: Panel Below a Button
