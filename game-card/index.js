'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { cn } from '../utils.js';
import { Skeleton } from '../skeleton/index.js';
function GameCardCover({ name, image, iconUrl, releaseYear, rank, placeholder }) {
    const [failed, setFailed] = useState([]);
    const [loaded, setLoaded] = useState();
    const small = rank !== undefined;
    const hasCover = image && !failed.includes(image);
    const src = hasCover ? image : iconUrl;
    if (src && !failed.includes(src)) {
        const loading = placeholder && loaded !== src && _jsx(Skeleton, { className: cn(PLACEHOLDER, 'pointer-events-none absolute inset-0 z-1 size-full rounded-[inherit]') });
        const picture = (_jsx("img", { draggable: false, className: hasCover ? 'size-full object-fill' : 'relative aspect-square w-[85%] rounded-[8px] object-cover', src: src, alt: "", onLoad: () => setLoaded(src), onError: () => setFailed([...failed, src]) }, src));
        if (hasCover)
            return _jsxs(_Fragment, { children: [loading, picture] });
        return (_jsxs("span", { className: "relative flex size-full items-center justify-center overflow-hidden rounded-[inherit] bg-dc-background-base-low", children: [loading, _jsx("img", { draggable: false, className: "absolute inset-0 size-full scale-120 object-cover blur-[24px]", src: src, alt: "" }), picture] }));
    }
    return (_jsxs("span", { className: "flex size-full flex-col items-center bg-[#423d80] p-3 text-center text-dc-text-overlay-light", children: [_jsx("span", { className: "flex-1" }), _jsx("span", { className: cn('font-medium', small ? 'line-clamp-3 text-[12px]/[16px]' : 'line-clamp-4 text-[16px]/[20px]'), children: name }), _jsx("span", { className: "flex-1" }), releaseYear !== undefined && _jsxs("span", { className: cn('font-normal', small ? 'text-[10px]/[12px]' : 'text-[14px]/[18px]'), children: ["(", releaseYear, ")"] })] }));
}
export function GameCard({ name, image, iconUrl, releaseYear, rank, genres = [], hovered, className, ...props }) {
    const isRanked = rank !== undefined;
    return (_jsxs("button", { type: "button", "aria-label": isRanked ? `#${rank}, ${name}, view game profile` : `${name}, view game profile`, "data-discord-hovered": hovered || undefined, className: cn('group/game dc-focus-ring flex shrink-0 cursor-pointer flex-col gap-2 text-left font-dc text-[16px]/[20px]', isRanked ? 'w-45 font-semibold text-dc-text-strong' : 'w-42 font-medium text-dc-text', className), ...props, children: [_jsxs("span", { className: cn('relative block aspect-3/4 w-full overflow-hidden shadow-dc-low', isRanked ? 'rounded-[16px]' : 'rounded-[12px] group-hover/game:shadow-dc-high group-data-discord-hovered/game:shadow-dc-high'), children: [_jsx("span", { className: "relative block size-full rounded-[inherit] transition-transform duration-600 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-hover/game:scale-106 motion-safe:group-data-discord-hovered/game:scale-106 motion-reduce:transition-none", children: _jsx(GameCardCover, { name: name, image: image, iconUrl: iconUrl, releaseYear: releaseYear, rank: rank, placeholder: !isRanked }) }), isRanked && (_jsxs("span", { className: "absolute inset-0 bg-[radial-gradient(80%_45%_at_0_0,rgb(0_0_0/0.85)_0,transparent_100%),linear-gradient(180deg,transparent_48%,rgb(0_0_0/0.45)_70%,#000_96%)] pt-2 pl-3 text-[44px]/[44px] font-bold text-white opacity-0 transition-opacity duration-200 ease-[cubic-bezier(.4,0,.2,1)] group-dc-hover/game:opacity-100", "aria-hidden": true, children: [rank, genres.length > 0 && _jsx("span", { className: "absolute inset-x-3 bottom-3 line-clamp-2 text-[12px]/[16px] font-medium", children: genres.slice(0, 2).join(' • ') })] }))] }), _jsx("span", { className: "w-full truncate", children: name })] }));
}
export function GameCardRecent({ name, image, iconUrl, releaseYear, subtext, news, hovered, className, ...props }) {
    const statusId = useId();
    const newsId = useId();
    const imageId = useId();
    const [failed, setFailed] = useState();
    const imageSrc = news?.image !== failed ? news?.image : undefined;
    const descriptions = [statusId, news && newsId, imageSrc && news?.imageAlt && imageId].filter(Boolean);
    return (_jsxs("button", { type: "button", "aria-label": `${name}, view game profile`, "aria-describedby": descriptions.join(' '), "data-discord-hovered": hovered || undefined, className: cn('dc-focus-ring flex min-h-44 w-105 max-w-full shrink-0 cursor-pointer items-end gap-4 rounded-[12px] bg-dc-background-surface-high p-4 text-left font-dc text-[14px]/[18px] text-dc-text hover:bg-dc-background-surface-higher data-discord-hovered:bg-dc-background-surface-higher', className), ...props, children: [_jsx("span", { className: "aspect-3/4 w-27 shrink-0 overflow-hidden rounded-[8px]", children: _jsx(GameCardCover, { name: name, image: image, iconUrl: iconUrl, releaseYear: releaseYear }) }), _jsxs("span", { className: "flex min-w-0 flex-1 flex-col gap-2", children: [_jsx("span", { className: "truncate text-[16px]/[20px] font-semibold", children: name }), _jsx("span", { id: statusId, className: "text-dc-text-subtle", children: subtext }), news && (_jsxs("span", { className: "flex items-center gap-2", children: [imageSrc && _jsx("img", { id: news.imageAlt ? imageId : undefined, className: "size-12 shrink-0 rounded-[4px] object-cover", src: imageSrc, alt: news.imageAlt ?? '', onError: () => setFailed(imageSrc) }, imageSrc), _jsx("span", { id: newsId, className: "line-clamp-2 min-w-0", children: news.text.trim() || 'Latest update' })] }))] })] }));
}
const PLACEHOLDER = 'bg-dc-icon-muted/10 opacity-100 motion-safe:animate-pulse motion-safe:[animation-delay:-1.4s] motion-safe:[animation-duration:2.8s] motion-safe:[animation-timing-function:ease-in-out]';
const SKELETONS = { cover: 'w-42', ranked: 'w-45', recent: 'relative min-h-44 w-105 max-w-full items-end rounded-[12px] bg-dc-background-surface-high p-4' };
export function GameCardSkeleton({ type = 'cover', className, ...props }) {
    const isRecent = type === 'recent';
    return (_jsxs("div", { "aria-hidden": true, className: cn('flex shrink-0', isRecent ? 'gap-4' : 'flex-col gap-2', SKELETONS[type], className), ...props, children: [isRecent && _jsx(Skeleton, { className: cn(PLACEHOLDER, 'absolute inset-0 rounded-[inherit]') }), _jsx(Skeleton, { className: cn(PLACEHOLDER, 'aspect-3/4', isRecent ? 'relative w-27 shrink-0 rounded-[8px]' : ['w-full shadow-dc-low', type === 'ranked' ? 'rounded-[16px]' : 'rounded-[12px]']) }), isRecent ? (_jsxs("span", { className: "relative flex min-w-0 flex-1 flex-col gap-2", children: [_jsx(Skeleton, { className: cn(PLACEHOLDER, 'h-6 w-3/5 rounded-[4px]') }), _jsx(Skeleton, { className: cn(PLACEHOLDER, 'h-4 w-2/5 rounded-[4px]') }), _jsx(Skeleton, { className: cn(PLACEHOLDER, 'h-8 w-9/10 rounded-[4px]') })] })) : (_jsx(Skeleton, { className: cn(PLACEHOLDER, 'h-5 w-7/10 rounded-[4px]') }))] }));
}
