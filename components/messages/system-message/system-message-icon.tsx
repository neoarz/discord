import { Badge } from '#components/badge';
import { Icon, type IconName } from '#components/icon';

const ICONS = {
  pin: { name: 'pin', size: 18 },
  thread: { name: 'thread', size: 18 },
  boost: { name: 'boost-gem', size: 16, className: 'text-[#ff73fa]' },
  edit: { name: 'pencil', size: 16 },
  friend: { name: 'user-check', size: 18, className: 'text-dc-status-positive' },
  sync: { name: 'refresh', size: 18, className: 'text-dc-status-positive' },
  voice: { name: 'voice-normal', size: 24, className: 'text-dc-status-positive' },
  'stream-ended': { name: 'screen-x', size: 20 },
  stage: { name: 'stage', size: 24, className: 'text-dc-text-muted' },
  'stage-start': { name: 'stage', size: 24, className: 'text-[#008545]' },
  hand: { name: 'hand-request-speak', size: 24, className: 'text-dc-text-muted' },
  speaker: { name: 'microphone-arrow-right', size: 24, className: 'text-dc-text-muted' },
  poll: { name: 'polls', size: 16, className: 'text-dc-interactive-icon' },
  warning: { name: 'circle-error', size: 16, className: 'text-dc-text-feedback-warning' },
  subscription: { name: 'ticket', size: 16 },
  leaderboard: { name: 'trophy', size: 18, className: 'text-dc-icon-muted' },
  music: { name: 'music', size: 16, className: 'text-dc-interactive-icon' },
  whiteboard: { name: 'paintbrush-thin', size: 16, className: 'text-dc-interactive-icon' },
  game: { name: 'game-controller', size: 18, className: 'text-dc-interactive-icon' },
  nitro: { name: 'nitro-wheel', size: 24, className: 'text-dc-icon-strong' },
  ban: { name: 'hammer', size: 20 },
  kick: { name: 'user-minus', size: 20 },
  timeout: { name: 'clock-warning', size: 20 },
  delete: { name: 'trash', size: 20 },
  resolved: { name: 'checkmark-small', size: 20 },
} as const satisfies Record<string, { name: IconName; size: number; className?: string }>;

const GREEN = '#3ba55c';
const RED = '#ed4245';

const PICTURES = {
  join: { viewBox: '0 0 18 18', fill: GREEN, path: 'm0 8h14.2l-3.6-3.6 1.4-1.4 6 6-6 6-1.4-1.4 3.6-3.6h-14.2' },
  leave: { viewBox: '0 0 18 18', fill: RED, path: 'm3.8 8 3.6-3.6-1.4-1.4-6 6 6 6 1.4-1.4-3.6-3.6h14.2v-2' },
  call: { viewBox: '0 0 18 18', fill: GREEN, path: 'M17.7163041 15.36645368c-.0190957.02699568-1.9039523 2.6680735-2.9957762 2.63320406-3.0676659-.09785935-6.6733809-3.07188394-9.15694343-5.548738C3.08002193 9.9740657.09772497 6.3791404 0 3.3061316v-.024746C0 2.2060575 2.61386252.3152347 2.64082114.2972376c.7110335-.4971705 1.4917101-.3149497 1.80959713.1372281.19320342.2744561 2.19712724 3.2811005 2.42290565 3.6489167.09884826.1608492.14714912.3554431.14714912.5702838 0 .2744561-.07975258.5770327-.23701117.8751101-.1527655.2902036-.65262318 1.1664385-.89862055 1.594995.2673396.3768148.94804468 1.26429792 2.351016 2.66357424 1.39173858 1.39027775 2.28923588 2.07641807 2.67002628 2.34187563.4302146-.2452108 1.3086162-.74238132 1.5972981-.89423205.5447887-.28682915 1.0907006-.31944893 1.4568885-.08661115.3459689.2182151 3.3383754 2.21027167 3.6225641 2.41611376.2695862.19234426.4144887.5399137.4144887.91672846 0 .2969525-.089862.61190215-.2808189.88523346' },
  'missed-call': { viewBox: '0 0 18 18', fill: '#99aab5', path: 'm3.2765961.00034226c3.0676659.09785934 6.6733809 3.07188394 9.15694343 5.548738 2.48356254 2.47685405 5.4658595 6.07177934 5.56358447 9.14478814 0 1.1000741-2.61386252 2.9908969-2.64082114 3.008894-.7110335.4971705-1.4917101.3149497-1.80959713-.1372281-.19320342-.2744561-2.19712724-3.2811005-2.42290565-3.6489167-.09884826-.1608492-.14714912-.3554431-.14714912-.5702838 0-.2744561.07975258-.5770327.23701117-.8751101.1527655-.2902036.65262318-1.1664385.89862055-1.594995-.2673396-.3768148-.94804468-1.26429792-2.351016-2.66357424-1.39173858-1.39027776-2.28923588-2.07641806-2.67002628-2.34187563-.4302146.2452108-1.3086162.74238132-1.5972981.89423205-.5447887.28682915-1.0907006.31944893-1.4568885.08661115-.3459689-.2182151-3.3383754-2.21027167-3.6225641-2.41611376-.2695862-.19234427-.4144887-.5399137-.4144887-.91672847 0-.29695252.089862-.61190217.2808189-.88523348.0190957-.02699568 1.9039523-2.6680735 2.9957762-2.63320406z' },
  removed: { viewBox: '0 0 24 24', fill: RED, path: 'm18.4 4-6.4 6.4-6.4-6.4-1.6 1.6 6.4 6.4-6.4 6.4 1.6 1.6 6.4-6.4 6.4 6.4 1.6-1.6-6.4-6.4 6.4-6.4z' },
  restored: { viewBox: '0 0 24 24', fill: GREEN, path: 'm21 7-12 12-5.5-5.5 1.41-1.41 4.09 4.08 10.59-10.58' },
} as const;

export type SystemMessageType = keyof typeof ICONS | keyof typeof PICTURES | 'stream';

function isPicture(type: SystemMessageType): type is keyof typeof PICTURES {
  return type in PICTURES;
}

export function SystemMessageIcon({ type }: { type: SystemMessageType }) {
  if (type === 'stream') return <Badge variant="notification">Live</Badge>;
  if (!isPicture(type)) return <Icon {...ICONS[type]} />;
  const { viewBox, fill, path } = PICTURES[type];
  return (
    <svg width={16} height={16} viewBox={viewBox} fill={fill} fillRule="evenodd" aria-hidden>
      <path d={path} />
    </svg>
  );
}
