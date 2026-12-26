'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { ProgressCircle } from '../progress-circle/index.js';
import { TooltipBubble } from '../tooltip/index.js';
const RING_CLASS = "before:pointer-events-none before:absolute before:-inset-px before:rounded-[inherit] before:p-px before:content-[''] before:[mask:linear-gradient(#fff_0_0)_content-box_exclude,linear-gradient(#fff_0_0)]";
const RARITIES = {
    rare: { icon: 'experimental-rare', label: 'Rare', className: 'bg-dc-badge-rare-background text-dc-badge-rare-text before:bg-[linear-gradient(-78deg,var(--dc-badge-rare-border-gradient-start),var(--dc-badge-rare-border-gradient-end))]' },
    epic: { icon: 'experimental-epic', label: 'Epic', className: 'bg-dc-badge-epic-background text-dc-badge-epic-text before:bg-[linear-gradient(-78deg,var(--dc-badge-epic-border-gradient-start),var(--dc-badge-epic-border-gradient-end))]' },
    mythic: { icon: 'experimental-mythic', label: 'Mythic', className: 'bg-dc-badge-mythic-background text-dc-badge-mythic-text before:bg-[linear-gradient(-78deg,var(--dc-badge-mythic-border-gradient-start),var(--dc-badge-mythic-border-gradient-end))]' },
};
export function NitroTooltip({ side, className, style, ...content }) {
    return (_jsx(TooltipBubble, { side: side, style: style, className: cn('max-w-none p-0', className), children: _jsx(NitroTooltipContent, { ...content }) }));
}
export function NitroTooltipContent({ title, image, animated, progress, eyebrow, description, rarity, variant }) {
    const mark = rarity && RARITIES[rarity];
    return (_jsxs("span", { className: cn('relative flex w-[200px] flex-col items-center px-3 text-center', description ? 'pb-4' : 'pb-6'), children: [mark && (_jsx("span", { role: "img", "aria-label": mark.label, className: cn('absolute top-3 right-3 flex size-5 items-center justify-center rounded-[8px] border border-transparent', RING_CLASS, mark.className), children: _jsx(Icon, { name: mark.icon, size: 12 }) })), _jsxs("span", { className: cn('relative mt-4 block h-16', animated && !progress && 'scale-140'), children: [_jsx("img", { className: "h-full", src: image, alt: title }), progress && (_jsx(ProgressCircle, { value: progress.value, label: title, size: 34, strokeWidth: 7, trackColor: progress.urgent ? '#77101c' : '#bd4f005c', className: cn('absolute right-[-6px] bottom-0 [--dc-plate:#000000b8] dc-light:[--dc-plate:#ffffffb8]', progress.urgent ? 'text-[#e0494d]' : 'text-[#bd4f00f5]'), backgroundColor: "var(--dc-plate)", children: _jsx("span", { className: "text-[14px]/[18px] font-semibold text-dc-text-subtle", children: progress.text }) }))] }), _jsxs("span", { className: cn('flex w-full flex-col gap-1 text-dc-text-subtle', eyebrow ? 'mt-3' : 'mt-4'), children: [eyebrow && _jsx("span", { children: eyebrow }), _jsx("span", { className: cn('w-full text-[16px]/[16px] font-black wrap-break-word text-dc-text-strong uppercase', variant === 'nitro' && 'italic'), children: title }), description && _jsx("span", { children: description })] })] }));
}
