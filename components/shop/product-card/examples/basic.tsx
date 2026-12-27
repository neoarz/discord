import { Avatar } from '#components/avatar';
import { ProductCard } from '#components/product-card';
import catEarsImage from '#assets/decorations/cat-ears-moving.webp';
import foxHatImage from '#assets/decorations/fox-hat-moving.webp';
import headsetImage from '#assets/decorations/headset-moving.webp';
import cityscapeImage from '#assets/nameplates/cityscape-moving.webp';

const VARIANTS = [
  { label: 'Red', color: '#c0392b' },
  { label: 'Blue', color: '#2980b9', owned: true },
  { label: 'Green', color: '#27ae60' },
  { label: 'White', color: '#f5f5f5', owned: true, light: true },
  { label: 'Black', color: '#2b2d31' },
];

export default function ProductCardBasic() {
  return (
    <div className="w-[568px] shrink-0 py-4 grid grid-cols-2 gap-6 px-6">
      <ProductCard name="Fox Hat" price="$4.99" badge="New">
        <Avatar src="/avatars/neo.webp" size={96} decoration={foxHatImage} />
      </ProductCard>
      <ProductCard name="Night Bundle" price="$9.99" fullPrice="$12.99" bundle itemCount={3} wishlisted>
        <img className="absolute inset-0 size-full object-cover" src="/images/media/city.webp" alt="" />
      </ProductCard>
      <ProductCard name="Cityscape" orbPrice={1400} insufficientOrbs>
        <img className="h-11 w-full rounded-[8px] object-cover object-right" src={cityscapeImage} alt="" />
      </ProductCard>
      <ProductCard name="Fox Hat" price="$4.99" hovered>
        <Avatar src="/avatars/neo.webp" size={96} decoration={foxHatImage} />
      </ProductCard>
      <ProductCard name="Night Bundle" price="$9.99" fullPrice="$12.99" bundle itemCount={3} hovered>
        <img className="absolute inset-0 size-full object-cover" src="/images/media/city.webp" alt="" />
      </ProductCard>
      <ProductCard name="Headset" price="$3.99" fullPrice="$4.99" variants={VARIANTS}>
        <Avatar src="/avatars/1.png" size={96} decoration={headsetImage} />
      </ProductCard>
      <ProductCard name="Headset" price="$3.99" fullPrice="$4.99" variants={VARIANTS} hovered>
        <Avatar src="/avatars/1.png" size={96} decoration={headsetImage} />
      </ProductCard>
      <ProductCard name="Cat Ears" state="owned">
        <Avatar src="/avatars/5.png" size={96} decoration={catEarsImage} />
      </ProductCard>
      <ProductCard name="Cat Ears" state="owned" hovered>
        <Avatar src="/avatars/5.png" size={96} decoration={catEarsImage} />
      </ProductCard>
      <ProductCard name="Cat Ears" state="unavailable" wishlistable={false} hovered>
        <Avatar src="/avatars/5.png" size={96} decoration={catEarsImage} />
      </ProductCard>
    </div>
  );
}
