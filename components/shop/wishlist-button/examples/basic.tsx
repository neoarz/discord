import { WishlistButton } from '#components/wishlist-button';

export default function WishlistButtonBasic() {
  return (
    <div className="w-[260px] flex items-center gap-3 p-6">
      <WishlistButton variant="secondary" size="sm" firstTime />
      <WishlistButton variant="secondary" size="sm" defaultSelected />
      <WishlistButton variant="secondary" size="xs" />
      <WishlistButton variant="secondary" size="md" />
      <WishlistButton variant="secondary" size="sm" disabled />
    </div>
  );
}
