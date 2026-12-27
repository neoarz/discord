Place Product Cards in a grid, as in the shop. While you point at a card, buttons to buy and gift it take the place of the price.

The preview is the child of the card. Use an [Avatar](/components/avatar) with a `decoration`, or a picture. The card is at least 246 pixels wide and high, and fills its place.

```tsx
import foxHat from 'discord/assets/decorations/fox-hat';

<ProductCard name="Fox Hat" price="$4.99" badge="New">
  <Avatar src="/avatars/neo.webp" size={96} decoration={foxHat} />
</ProductCard>
```

Draw a ProductCardSkeleton for each card while the products load.

For a bundle, set `itemCount` to show the piece count. For a picture that fills the card, set `bundle` and give the picture `className="absolute inset-0 size-full object-cover"`.

## Price and Button

Pass `onAction` to handle the main button separately from a card click. Its text follows from the price. Set `buttonLabel` to write your own.

| Fields | Price | Button |
|---|---|---|
| `price` | The price | Buy for $4.99 |
| `orbPrice` | The price in Orbs | Redeem, with the price. The gift button needs a `price` too |
| `orbPrice` with `insufficientOrbs` | The price in gray | View Details, or Payment Options if `price` is set too |
| `state="owned"` | Acquired | Use Now |
| `state="free"` | Free | Add to your collection |
| `state="nitro"` | Included with Nitro | Unlock with Nitro, or Add to your collection with `nitro` |
| `state="unavailable"` | Not Available | View Details |
| `state="bundle-owned"` | Bundle unavailable | View Details |
| None of them | Nothing | View Details |

An `owned` product has no heart. Set `canUseNow={false}` to show Edit User Profile.

## Colors

The first unowned color starts selected. Use the arrow keys, Home and End to move between colors, then Space to choose one. Each color can have its own `offer`, `owned` and `wishlisted` values. The preview is your own, so change it in `onSelectVariant`. To show a color already while the pointer is over its circle, use `onPreviewVariant` too.

```tsx
const [color, setColor] = useState('Red');

<ProductCard name="Headset" price="$3.99" variants={variants} onSelectVariant={setColor}>
  <img src={PREVIEWS[color]} alt="" />
</ProductCard>
```

The plus opens the product, so it calls `onClick`.

## Discounts

Set `fullPrice` to cross out the old price, or `discount` to write the percent in green, with the Nitro wheel before the price. When both are set, only `fullPrice` is drawn. Set `discountSource="xbox"` to show the Xbox Game Pass tag.

## Parts of the Shop

Use these on the page of one product.

- `ProductCardPrice` is the price alone.
- `ProductCardAction` is the text of the main button. Place it inside a [Button](/components/button).
- `ProductCardVariants` are the color circles. They remember the selected one, or you keep it yourself:

```tsx
<ProductCardVariants variants={variants} selected={color} onSelect={setColor} />
```

## Examples

### basic: Products
