'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { ServerBadge, ServerBadgeStar } from '../server-badge/index.js';
import { Tooltip, TooltipContent } from '../tooltip/index.js';
const GEMS = {
    0: { icon: 'boost-tier1-simple', className: 'text-white/20' },
    1: { icon: 'boost-tier1-simple', className: '' },
    2: { icon: 'boost-tier2-simple', className: '' },
    3: { icon: 'boost-tier3-simple', className: 'text-dc-guild-boosting-pink' },
};
const SIZE_CLASS = 'size-4.5 [&>svg:first-child]:size-4.5';
export function InviteServerBadge({ badge, boosts }) {
    if (badge)
        return _jsx(ServerBadge, { type: badge, boosts: boosts && boosts.level > 0 ? { level: boosts.level, count: boosts.count } : undefined, className: SIZE_CLASS });
    if (!boosts)
        return null;
    const { icon, className } = GEMS[boosts.level];
    const level = boosts.level === 0 ? 'No Level' : `Level ${boosts.level}`;
    return (_jsx(Tooltip, { rich: true, side: "bottom", label: _jsx(TooltipContent, { title: level, children: `${boosts.count} ${boosts.count === 1 ? 'Boost' : 'Boosts'}` }), children: _jsx(ServerBadgeStar, { "aria-label": level, className: cn('text-dc-icon-muted', SIZE_CLASS), children: _jsx(Icon, { name: icon, size: 12, className: className }) }) }));
}
const MOST_GAMES = 5;
export function InviteGames({ games }) {
    const [first, ...others] = games;
    if (!first)
        return null;
    if (others.length === 0)
        return _jsxs("div", { className: "flex items-center gap-2 text-[14px]/[18px] font-medium", children: [_jsx(GameIcon, { game: first }), first.name] });
    const hidden = games.slice(MOST_GAMES);
    const covered = hidden[0];
    return (_jsxs("div", { className: "flex gap-1", children: [games.slice(0, MOST_GAMES).map((game) => _jsx(Tooltip, { side: "bottom", label: game.name, children: _jsx(GameIcon, { game: game }) }, game.name)), covered && (_jsx(Tooltip, { side: "bottom", label: _jsx("span", { className: "flex flex-col gap-1 py-2", children: hidden.map((game) => _jsxs("span", { className: "flex items-center gap-2 text-[12px]/[16px] font-medium", children: [_jsx(GameIcon, { game: game }), game.name] }, game.name)) }), children: _jsxs("span", { className: "relative flex size-[26px] shrink-0 items-center justify-center", children: [_jsx("img", { className: GAME_CLASS, src: covered.iconUrl, alt: covered.name }), _jsxs("span", { className: "absolute inset-0 flex items-center justify-center rounded-[4px] bg-dc-background-scrim text-[12px]/[16px] text-dc-text-overlay-light", children: ["+", hidden.length] })] }) }))] }));
}
const GAME_CLASS = 'size-full rounded-[4px] border border-dc-border-muted object-contain';
function GameIcon({ game, ...props }) {
    return (_jsxs("span", { className: "relative size-[26px] shrink-0", ...props, children: [_jsx("img", { className: GAME_CLASS, src: game.iconUrl, alt: game.name }), game.popular && _jsx("span", { className: "absolute -top-1 -right-1 flex size-3.5 items-center justify-center rounded-full bg-dc-background-surface-highest text-[#E38A56]", children: _jsx(Icon, { name: "fire", size: 10 }) })] }));
}
