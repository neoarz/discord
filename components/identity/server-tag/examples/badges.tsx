import { ServerTag, type ServerTagBadge } from '#components/server-tag';

const BADGES: readonly ServerTagBadge[] = [
  'sword', 'water-drop', 'skull', 'toadstool', 'moon', 'lightning', 'leaf', 'heart',
  'fire', 'compass', 'crosshairs', 'flower', 'force', 'gem', 'lava', 'psychic',
  'smoke', 'snow', 'sound', 'sun', 'wind', 'bunny', 'dog', 'frog',
  'goat', 'cat', 'diamond', 'crown', 'trophy', 'money-bag', 'dollar-sign', 'clover',
  'blossom', 'potted-plant', 'maple', 'wilted-flower', 'butterfly', 'snail', 'caterpillar', 'spider',
  'bee',
];

export default function ServerTagBadges() {
  return (
    <div className="grid w-[620px] p-4 grid-cols-4 gap-x-2 gap-y-3 text-[12px]/[16px] text-dc-text-muted">
      {BADGES.map((badge) => <span key={badge} className="flex items-center gap-1.5"><ServerTag name="GAME" badge={badge} />{badge}</span>)}
    </div>
  );
}
