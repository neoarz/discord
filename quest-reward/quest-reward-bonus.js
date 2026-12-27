'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
export function QuestRewardBonus({ value, nitro, xboxGamePass, className, onClick }) {
    const isXbox = xboxGamePass && !nitro;
    return (_jsx("button", { type: "button", className: cn('dc-focus-ring shrink-0 cursor-pointer rounded-full font-dc text-[16px]/[16px]', className), onClick: onClick, children: _jsxs("span", { className: cn('inline-flex h-[19px] items-center gap-1 rounded-full px-2 font-dc text-[12px]/[16px] font-semibold text-dc-text-overlay-light', isXbox ? 'bg-dc-background-brand' : 'bg-[linear-gradient(90deg,#8c138180_0,#612bb080_120%)] backdrop-blur-[12px] dc-light:bg-[linear-gradient(90deg,#8c138180_0,#612bb080_120%),linear-gradient(#121214,#121214)] dc-light:backdrop-blur-none'), children: [!isXbox && _jsx(Icon, { name: "nitro-wheel", size: 16 }), nitro || isXbox ? `${value}x` : `Unlock ${value}x`] }) }));
}
export function QuestRewardGlow({ className }) {
    return _jsx("span", { "aria-hidden": true, className: cn('pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-r from-(--dc-expressive-gradient-nitro-pink-start) to-(--dc-expressive-gradient-nitro-pink-end) mask-[linear-gradient(transparent,#000)] opacity-40 dc-light:opacity-25', className) });
}
