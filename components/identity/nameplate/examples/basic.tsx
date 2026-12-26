import { Avatar } from '#components/avatar';
import { Nameplate, type NameplateProps } from '#components/nameplate';
import angelsImage from '#assets/nameplates/angels.png';
import cityscapeImage from '#assets/nameplates/cityscape.png';
import koiPondImage from '#assets/nameplates/koi-pond.png';
import twilightImage from '#assets/nameplates/twilight.png';

const ROWS = [
  { name: 'neo', avatar: '/avatars/neo.webp', plate: { color: 'cobalt', image: twilightImage, nameWidth: 82 } },
  { name: 'sam', avatar: '/avatars/1.png', plate: { color: 'violet', image: cityscapeImage, selected: true } },
  { name: 'alex', avatar: '/avatars/2.png', plate: { color: 'teal', image: koiPondImage, hovered: true } },
  { name: 'neo', avatar: '/avatars/neo.webp', plate: { color: 'bubble-gum', image: angelsImage, type: 'profile' } },
] satisfies { name: string; avatar: string; plate: NameplateProps }[];

export default function NameplateBasic() {
  return (
    <div className="w-[264px] py-4 grid gap-1 px-4">
      {ROWS.map(({ name, avatar, plate }) => (
        <div key={plate.color} className="relative isolate flex h-[42px] items-center gap-3 rounded-[8px] px-2 font-medium">
          <Nameplate {...plate} />
          <Avatar src={avatar} status="online" />
          {name}
        </div>
      ))}
    </div>
  );
}
