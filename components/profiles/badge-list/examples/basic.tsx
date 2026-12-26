import { BadgeList, type BadgeListBadge } from '#components/badge-list';
import boost4Image from '#assets/badges/boost-4.png';
import legacyUsernameImage from '#assets/badges/legacy-username.png';
import nitroImage from '#assets/badges/nitro.png';
import questImage from '#assets/badges/quest.png';

const badges: readonly BadgeListBadge[] = [
  { label: 'Nitro', description: 'Subscriber since Mar 3, 2024', image: nitroImage },
  { label: 'Server boosting since Jun 1, 2025', image: boost4Image },
  { label: 'Completed a Quest', image: questImage },
  { label: 'Originally known as', description: 'neo#0001', image: legacyUsernameImage },
];

export default function BadgeListBasic() {
  return (
    <div className="w-[280px] py-4 grid justify-items-start gap-4 px-5">
      <BadgeList badges={badges} />
      <BadgeList badges={badges.slice(0, 2)} count={7} />
      <BadgeList badges={badges.slice(0, 3)} editable hovered />
      <BadgeList badges={badges.slice(0, 3)} editable unread />
      <BadgeList badges={[]} editable />
      <BadgeList badges={badges.slice(2)} framed={false} />
    </div>
  );
}
