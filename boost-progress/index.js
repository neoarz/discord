'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Badge } from '../badge/index.js';
import { Icon } from '../icon/index.js';
export function BoostProgress({ boostCount, goal, hovered, className, ...props }) {
    const percent = Math.min(100, (100 * boostCount) / goal);
    return (_jsx("button", { type: "button", "data-discord-hovered": hovered || undefined, className: cn('dc-focus-ring group/boost ml-2 block w-[calc(100%-8px)] cursor-pointer border-b border-dc-border-subtle px-1 pt-1 pb-3 font-dc text-[12px]/[16px] font-semibold text-dc-text', className), ...props, children: _jsxs("span", { className: "relative block", children: [_jsx("span", { className: "block h-[26px] rounded-full bg-dc-background-base-low shadow-[inset_0_0_0_1px_var(--dc-border-subtle)] transition-transform duration-200 group-dc-hover/boost:scale-x-102 group-dc-hover/boost:scale-y-110" }), _jsx("span", { style: { width: `calc(${percent}% - 4px)` }, className: cn('absolute inset-0.5 rounded-full bg-linear-270 from-dc-guild-boosting-pink-refresh/40 to-dc-guild-boosting-pink-refresh/10 shadow-[0_1px_4px_0_#00000024,inset_0_0_4.6px_0_#ff4cd233] group-dc-hover/boost:from-dc-guild-boosting-pink-refresh/70 group-dc-hover/boost:to-dc-guild-boosting-pink-refresh/25', percent <= 5 && 'rounded-r-none') }), _jsxs("span", { className: "absolute inset-x-2 inset-y-0 flex items-center justify-between gap-2", children: [_jsxs("span", { className: "flex min-w-0 items-center gap-0.5", children: [_jsx("span", { className: "truncate", children: "Boost Goal" }), boostCount >= goal && _jsx("span", { className: "truncate", children: "\uD83C\uDF89" })] }), _jsxs("span", { className: "flex min-w-0 items-center gap-0.5 opacity-70 group-dc-hover/boost:opacity-100", children: [_jsx("span", { className: "truncate", children: boostCount >= goal ? `${boostCount} Boosts` : `${boostCount}/${goal} Boosts` }), _jsx(Icon, { name: "chevron-small-right", size: 12, className: "shrink-0" })] })] })] }) }));
}
const LEVELS = {
    1: { icon: 'boost-gem-outline', boosts: 2 },
    2: { icon: 'boost-gem', boosts: 7 },
    3: { icon: 'boost-tier3', boosts: 14 },
};
const LEVEL_STATES = {
    locked: { line: 'bg-dc-background-mod-strong', marker: 'bg-dc-background-mod-strong' },
    reached: { line: 'bg-dc-guild-boosting-pink', marker: 'bg-dc-guild-boosting-pink' },
    current: { line: 'bg-dc-background-mod-strong', marker: 'bg-dc-guild-boosting-pink' },
};
export function BoostProgressLevels({ className, ...props }) {
    return _jsx("ol", { className: cn('font-dc text-[14px]/[18px] font-medium text-dc-text', className), ...props });
}
export function BoostProgressLevel({ level, state = 'locked', progress = 0, action, children }) {
    const { icon, boosts } = LEVELS[level];
    const { line, marker } = LEVEL_STATES[state];
    const isLocked = state === 'locked';
    return (_jsxs("li", { className: "group/level relative pb-6 pl-[38px] last:pb-0", children: [_jsx("span", { className: cn('absolute top-[45px] -bottom-[21px] left-2.5 w-1 overflow-hidden group-last/level:hidden', line), children: state === 'current' && _jsx("span", { className: "absolute inset-x-0 -top-3 rounded-full bg-dc-guild-boosting-pink", style: { height: `calc((100% + 24px) * ${progress})` } }) }), _jsx("span", { className: cn('absolute top-[25px] left-1 flex size-4 items-center justify-center rounded-full text-white', marker, state === 'current' && 'scale-[1.625] shadow-[0_4px_8px_#0000003d]'), children: state === 'current' && _jsx(Icon, { name: "checkmark-large", size: 10 }) }), _jsxs("div", { className: "rounded-[8px] border border-dc-border-subtle bg-dc-background-mod-muted shadow-dc-low", children: [_jsxs("div", { className: cn('flex items-center rounded-t-[8px] border-b border-dc-border-subtle p-4', isLocked ? 'bg-dc-background-mod-subtle' : 'bg-dc-background-surface-high', !children && 'mb-4 rounded-[8px]'), children: [_jsx(Icon, { name: icon, size: 32, className: cn('mr-4 shrink-0', isLocked ? 'text-dc-primary-500' : 'text-dc-guild-boosting-pink') }), _jsxs("h3", { className: cn('flex-1 text-[16px]/[20px] font-semibold text-dc-interactive-text', !isLocked && 'text-dc-interactive-text-active'), children: ["Level ", level] }), action ?? (isLocked
                                ? _jsxs(_Fragment, { children: [_jsxs("span", { className: "text-[16px]/[20px] font-normal text-dc-text", children: [boosts, " Boosts"] }), _jsx(Icon, { name: "lock", size: 30, className: "ml-4 text-dc-icon-muted" })] })
                                : _jsx("span", { className: "rounded-[10px] bg-linear-to-r from-dc-guild-boosting-blue-for-gradients to-dc-guild-boosting-purple-for-gradients px-2 py-1 text-[12px]/[12px] font-medium text-white uppercase", children: "Unlocked" }))] }), children && (_jsxs("div", { className: "rounded-b-[8px] bg-dc-card-background p-4", children: [level > 1 && _jsx("p", { className: "mb-4", children: "Boosted servers get everything previous, and \u2014" }), _jsx("div", { className: "grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5", children: children })] }))] })] }));
}
export function BoostProgressPerk({ icon, title, description, new: isNew }) {
    return (_jsxs("div", { className: "flex text-[12px]/[16px]", children: [_jsx(Icon, { name: icon, size: 20, className: "shrink-0" }), _jsxs("div", { className: "ml-2.5", children: [_jsxs("h4", { className: "font-semibold text-dc-text-strong", children: [title, isNew && _jsx(Badge, { variant: "primary", className: "ml-1 align-bottom", children: "New" })] }), description && _jsx("p", { className: "mt-1 text-dc-text-subtle", children: description })] })] }));
}
