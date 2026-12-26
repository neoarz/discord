'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { ServerBadge } from '../server-badge/index.js';
import { ServerIcon, serverInitials } from '../server-icon/index.js';
import { Skeleton } from '../skeleton/index.js';
import { Spinner } from '../spinner/index.js';
import studentHubImage from '../assets/student-hub.js';
const SIZES = {
    sm: { card: 'h-[258px] w-50 cursor-default border-0 bg-dc-background-surface-high shadow-[var(--dc-shadow-border),var(--dc-shadow-high)] dc-light:shadow-[0_0_0_1px_color-mix(in_srgb,var(--dc-primary-300)_30%,transparent),0_4px_4px_0_#00000014] disabled:*:opacity-40', mask: 'bg-dc-background-mod-normal dc-light:bg-dc-background-surface-high', image: 'h-28', icon: '-bottom-[21px]', details: 'px-3 pt-7 pb-3', description: 'my-2 line-clamp-3 wrap-break-word' },
    md: { card: 'min-h-62 border-0 bg-dc-background-mod-normal', mask: 'bg-dc-background-mod-normal', image: 'h-27', icon: '-bottom-8', details: 'px-4 pt-[33px] pb-4', description: 'mt-1 mb-4 line-clamp-2' },
    lg: { card: 'h-[322px] enabled:dc-hover:border-dc-border-strong enabled:dc-hover:bg-dc-background-surface-high enabled:dc-hover:shadow-dc-low', mask: 'bg-dc-background-base-low group-enabled/card:group-dc-hover/card:bg-dc-background-surface-high', image: 'h-[146px]', icon: '-bottom-[26px]', details: 'px-4 pt-7 pb-4', description: 'mt-1 mb-4 line-clamp-3 text-ellipsis' },
};
const INITIAL_SIZES = [16, 16, 14, 14, 12, 10, 8];
const PLACEHOLDER = 'motion-safe:animate-[dc-server-card-pulse_1.8s_ease-in-out_infinite]';
const CARD = 'rounded-[8px] border border-dc-border-subtle bg-dc-background-base-low font-dc text-dc-text';
export function ServerCard({ name, description, iconUrl, image, onlineCount, memberCount, badge, size = 'lg', loading, hovered, className, disabled, ...props }) {
    const look = SIZES[size];
    const small = size === 'sm';
    const initials = small && !iconUrl ? serverInitials(name) : undefined;
    const hub = size === 'lg' && (badge === 'hub' || badge === 'verified-hub');
    const banner = image ?? (hub ? studentHubImage : undefined);
    if (small && loading)
        return _jsx(Skeleton, { className: cn(CARD, look.card, PLACEHOLDER, className) });
    return (_jsxs("button", { type: "button", "aria-label": `View server, ${name}`, "aria-busy": loading, disabled: disabled || loading, "data-discord-hovered": hovered || undefined, className: cn('group/card dc-focus-ring relative flex w-full cursor-pointer overflow-hidden flex-col text-left transition-[background-color,border-color,box-shadow] duration-200 disabled:cursor-auto disabled:*:opacity-50', CARD, look.card, className), ...props, children: [_jsxs("span", { className: cn('relative block w-full shrink-0 bg-cover bg-center', look.image, !banner && "bg-(image:--dc-image-server-card) dc-light:bg-(image:--dc-image-server-card-light)"), children: [banner && _jsx("img", { className: "size-full object-cover", src: banner, alt: "" }), _jsx("span", { className: cn('absolute left-3 p-1 transition-[background-color] duration-200', size === 'md' ? 'rounded-full' : 'rounded-[16px]', look.mask, look.icon), children: initials !== undefined ? (_jsx("span", { className: "flex size-10 items-center justify-center overflow-hidden rounded-[12px] bg-dc-brand-500 leading-[18px] font-normal text-white", style: { fontSize: INITIAL_SIZES[initials.length] ?? 8 }, children: _jsx("span", { children: initials }) })) : size === 'lg' ? (_jsx("span", { className: "block size-12 overflow-hidden rounded-[12px]", children: iconUrl ? _jsx("img", { className: "size-full", src: iconUrl, alt: "" }) : _jsx("span", { className: "block size-full border border-[#c0c0c0]" }) })) : _jsx(ServerIcon, { name: name, src: iconUrl, size: size === 'sm' ? 40 : 50 }) })] }), _jsxs("span", { className: cn('flex w-full min-w-0 flex-1 flex-col', look.details), children: [_jsxs("span", { className: cn('flex w-full items-center gap-1 text-[16px]/[20px]', small ? 'font-normal text-dc-text' : 'font-semibold text-dc-text-strong'), children: [badge && _jsx(ServerBadge, { type: badge, className: "-ms-0.5" }), _jsx("span", { className: "truncate", children: name })] }), description && _jsx("span", { className: cn('text-[14px]/[18px]', look.description), children: description }), _jsxs("span", { className: "flex flex-1 items-end gap-x-4 text-[12px]/[16px]", children: [onlineCount !== undefined && _jsx(ServerCardCount, { wrap: small, dot: "bg-dc-green-360", label: `${onlineCount.toLocaleString('en-US')} Online` }), memberCount !== undefined && _jsx(ServerCardCount, { wrap: small, dot: small ? 'bg-dc-text-muted' : size === 'md' ? undefined : 'bg-dc-primary-300', label: `${memberCount.toLocaleString('en-US')} ${memberCount === 1 ? 'Member' : 'Members'}` })] })] }), size === 'lg' && (_jsx("span", { className: "absolute top-2 right-2 grid size-8 place-items-center rounded-[4px] bg-dc-background-scrim text-dc-interactive-text opacity-0 transition-opacity duration-100 ease-in-out group-disabled/card:hidden group-focus/card:opacity-100 group-dc-hover/card:opacity-100 hover:text-dc-interactive-text-active dc-light:bg-dc-background-base-lower", children: _jsx(Icon, { name: "maximize", size: 16 }) })), loading && _jsx("span", { className: "absolute inset-0 grid place-items-center opacity-100!", children: _jsx("span", { className: "grid size-12 place-items-center rounded-[8px] bg-dc-primary-800", children: _jsx(Spinner, { type: "pulsing-ellipsis" }) }) })] }));
}
function ServerCardCount({ dot, label, wrap }) {
    return (_jsxs("span", { className: cn('flex items-center gap-1', !wrap && 'min-w-0'), children: [dot ? _jsx("span", { className: cn('size-2 shrink-0 rounded-full', dot) }) : _jsx(Icon, { name: "user", size: 16, className: "shrink-0" }), _jsx("span", { className: wrap ? undefined : 'truncate', children: label })] }));
}
export function ServerCardSkeleton({ className, ...props }) {
    return _jsx(Skeleton, { className: cn('h-[322px] w-full', CARD, PLACEHOLDER, className), ...props });
}
export function ServerCardJoinHub({ joined, onJoin, className, ...props }) {
    return (_jsxs("div", { className: cn(CARD, 'flex h-80 flex-col bg-dc-card-background p-4', className), ...props, children: [_jsx("span", { className: "mb-4 grid size-12 place-items-center rounded-full bg-dc-green-360 text-white", children: _jsx(Icon, { name: "hub" }) }), _jsx("p", { className: "mb-4 text-[20px]/[24px] font-semibold text-dc-text-strong", children: joined ? 'Attend multiple schools?' : 'Find study groups, clubs, and friends in the Student Hub for your school!' }), _jsx("p", { className: "text-[14px]/[18px]", children: joined ? 'Join the Student Hub for any school you’re attending.' : 'Meet classmates from your school, discover communities, and share your servers, all in one place.' }), _jsx(Button, { className: "mt-auto", variant: joined ? 'secondary' : 'success', size: "sm", fullWidth: true, onClick: onJoin, children: joined ? 'Join Another Hub' : 'Join Hub' })] }));
}
