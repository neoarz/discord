import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { ServerBadge, ServerBadgeStar, type ServerBadgeProps } from '#components/server-badge';
import { Tooltip, TooltipContent } from '#components/tooltip';

export interface InviteServer {
  /** The sign after the name, for a server that Discord checked or that is open to a community. */
  badge?: ServerBadgeProps['type'];
  /** The boosts of the server. Without a `badge`, they draw a gray star with a gem after the name. With one, they go into its tooltip. */
  boosts?: {
    /** The boost level. 0 is a server with boosts that has no level yet. */
    readonly level: 0 | 1 | 2 | 3;
    /** How many boosts the server has. */
    readonly count: number;
  };
}

const GEMS = {
  0: { icon: 'boost-tier1-simple', className: 'text-white/20' },
  1: { icon: 'boost-tier1-simple', className: '' },
  2: { icon: 'boost-tier2-simple', className: '' },
  3: { icon: 'boost-tier3-simple', className: 'text-dc-guild-boosting-pink' },
} as const satisfies Record<number, { icon: IconName; className: string }>;

const SIZE_CLASS = 'size-4.5 [&>svg:first-child]:size-4.5';

export function InviteServerBadge({ badge, boosts }: InviteServer) {
  if (badge) return <ServerBadge type={badge} boosts={boosts && boosts.level > 0 ? { level: boosts.level as 1 | 2 | 3, count: boosts.count } : undefined} className={SIZE_CLASS} />;
  if (!boosts) return null;
  const { icon, className } = GEMS[boosts.level];
  const level = boosts.level === 0 ? 'No Level' : `Level ${boosts.level}`;
  return (
    <Tooltip rich side="bottom" label={<TooltipContent title={level}>{`${boosts.count} ${boosts.count === 1 ? 'Boost' : 'Boosts'}`}</TooltipContent>}>
      <ServerBadgeStar aria-label={level} className={cn('text-dc-icon-muted', SIZE_CLASS)}><Icon name={icon} size={12} className={className} /></ServerBadgeStar>
    </Tooltip>
  );
}

export interface InviteGame {
  /** The name of the game, in its tooltip. */
  readonly name: string;
  /** The URL of its icon. */
  readonly iconUrl: string;
  /** Puts a flame on the icon, because many people play it right now. */
  readonly popular?: boolean;
}

const MOST_GAMES = 5;

export function InviteGames({ games }: { games: readonly InviteGame[] }) {
  const [first, ...others] = games;
  if (!first) return null;
  if (others.length === 0) return <div className="flex items-center gap-2 text-[14px]/[18px] font-medium"><GameIcon game={first} />{first.name}</div>;
  const hidden = games.slice(MOST_GAMES);
  const covered = hidden[0];
  return (
    <div className="flex gap-1">
      {games.slice(0, MOST_GAMES).map((game) => <Tooltip key={game.name} side="bottom" label={game.name}><GameIcon game={game} /></Tooltip>)}
      {covered && (
        <Tooltip side="bottom" label={<span className="flex flex-col gap-1 py-2">{hidden.map((game) => <span key={game.name} className="flex items-center gap-2 text-[12px]/[16px] font-medium"><GameIcon game={game} />{game.name}</span>)}</span>}>
          <span className="relative flex size-[26px] shrink-0 items-center justify-center">
            <img className={GAME_CLASS} src={covered.iconUrl} alt={covered.name} />
            <span className="absolute inset-0 flex items-center justify-center rounded-[4px] bg-dc-background-scrim text-[12px]/[16px] text-dc-text-overlay-light">+{hidden.length}</span>
          </span>
        </Tooltip>
      )}
    </div>
  );
}

const GAME_CLASS = 'size-full rounded-[4px] border border-dc-border-muted object-contain';

function GameIcon({ game, ...props }: { game: InviteGame }) {
  return (
    <span className="relative size-[26px] shrink-0" {...props}>
      <img className={GAME_CLASS} src={game.iconUrl} alt={game.name} />
      {game.popular && <span className="absolute -top-1 -right-1 flex size-3.5 items-center justify-center rounded-full bg-dc-background-surface-highest text-[#E38A56]"><Icon name="fire" size={10} /></span>}
    </span>
  );
}
