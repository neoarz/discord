A Nitro Tooltip is the large tooltip of a badge on a profile. It shows the picture, what the badge is for, and how long it takes to get the next one.

`NitroTooltip` draws an open bubble where you put it. A [Badge List](/components/badge-list) opens it for you.

## Open It on Hover

Use `NitroTooltipContent` as the `label` of a [Tooltip](/components/tooltip), and remove the space and the width limit of its bubble.

```tsx
<Tooltip delay={300} className="max-w-none p-0" label={<NitroTooltipContent title="Gold" image="/badges/gold.png" />}>
  <img src="/badges/gold.png" alt="Gold" />
</Tooltip>
```

## Examples

### basic: Badges

A Nitro badge, a badge with a rarity, and one you do not have yet.
