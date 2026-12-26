import { ICON_NAMES, Icon, type IconName } from '#components/icon';

const PLAIN_LOGOS: ReadonlySet<IconName> = new Set(['apple-brand-light', 'epic-games-brand-dark', 'mastodon-brand', 'roblox-brand-dark', 'steam-brand-dark', 'steam-brand-light']);

export default function IconAll() {
  return (
    <div className="w-[420px] flex flex-wrap gap-4 p-6 text-dc-icon-subtle">
      {ICON_NAMES.map((name) => <span key={name} title={name}><Icon name={name} className={PLAIN_LOGOS.has(name) ? 'text-dc-icon-subtle' : undefined} /></span>)}
    </div>
  );
}
