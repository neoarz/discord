import type { User } from '#components/avatar';
import { Message } from '#components/message';
import catEarsImage from '#assets/decorations/cat-ears.png';
import catEarsMoving from '#assets/decorations/cat-ears-moving.webp';

const sam: User = { name: 'sam', avatar: '/avatars/1.png', color: ['#ff4cd2', '#5865f2'], decoration: catEarsImage, movingDecoration: catEarsMoving };
const alex: User = { name: 'alex', avatar: '/avatars/2.png', nameStyle: { font: 'sakura', effect: 'toon', colors: ['#3498db'] } };

export default function MessageNameStyles() {
  return (
    <div className="w-[480px] pb-4">
      <Message user={sam} time="11:31 AM" content="new avatar decoration!" />
      <Message user={alex} time="11:32 AM" content="and i have a new name font" />
    </div>
  );
}
