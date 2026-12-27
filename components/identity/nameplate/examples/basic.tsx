import { useState } from 'react';
import { Avatar } from '#components/avatar';
import { Nameplate, type NameplateProps } from '#components/nameplate';
import angelsImage from '#assets/nameplates/angels.png';
import angelsMoving from '#assets/nameplates/angels-moving.webp';
import cityscapeImage from '#assets/nameplates/cityscape.png';
import cityscapeMoving from '#assets/nameplates/cityscape-moving.webp';
import koiPondImage from '#assets/nameplates/koi-pond.png';
import koiPondMoving from '#assets/nameplates/koi-pond-moving.webp';
import twilightImage from '#assets/nameplates/twilight.png';
import twilightMoving from '#assets/nameplates/twilight-moving.webp';

const ROWS = [
  { name: 'neo', avatar: '/avatars/neo.webp', plate: { color: 'cobalt', image: twilightImage, movingImage: twilightMoving, nameWidth: 82 } },
  { name: 'sam', avatar: '/avatars/1.png', plate: { color: 'violet', image: cityscapeImage, movingImage: cityscapeMoving, selected: true } },
  { name: 'alex', avatar: '/avatars/2.png', plate: { color: 'teal', image: koiPondImage, movingImage: koiPondMoving, hovered: true } },
  { name: 'neo', avatar: '/avatars/neo.webp', plate: { color: 'bubble-gum', image: angelsImage, movingImage: angelsMoving, type: 'profile', hovered: true } },
] satisfies { name: string; avatar: string; plate: NameplateProps }[];

export default function NameplateBasic() {
  const [over, setOver] = useState<string>();
  return (
    <div className="w-[264px] py-4 grid gap-1 px-4">
      {ROWS.map(({ name, avatar, plate }) => (
        <div key={plate.color} onMouseEnter={() => setOver(plate.color)} onMouseLeave={() => setOver(undefined)} className="relative isolate flex h-[42px] items-center gap-3 rounded-[8px] px-2 font-medium">
          <Nameplate {...plate} hovered={plate.hovered || over === plate.color} />
          <Avatar src={avatar} status="online" />
          {name}
        </div>
      ))}
    </div>
  );
}
