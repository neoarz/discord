'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
export function ChatBoxLimit({ remaining, showCount = true, showNitroOffer, nitroLimit, className, onNitroClick }) {
    const gradient = useId();
    return (_jsxs("div", { className: cn('flex flex-col items-end text-[14px]/[18px]', className), children: [_jsxs("span", { className: "flex h-6 items-center gap-1", children: [nitroLimit !== undefined && remaining >= 0 && (_jsx(Tooltip, { label: `Nitro is powering you with ${nitroLimit} characters per message!`, children: _jsx(Icon, { name: "nitro-wheel", size: 24, className: "text-dc-interactive-text" }) })), showCount && (_jsx(Tooltip, { label: hint(remaining), children: _jsx("span", { className: cn('font-semibold tabular-nums', remaining < 0 && 'text-dc-text-feedback-critical'), children: remaining }) }))] }), showNitroOffer === 'icon' && (_jsx(Tooltip, { label: "Send longer messages with Discord Nitro!", children: _jsx("button", { type: "button", "aria-label": "Send longer messages with Discord Nitro!", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text", onClick: onNitroClick, children: _jsx(Icon, { name: "nitro-wheel", size: 18 }) }) })), showNitroOffer === true && (_jsxs("div", { className: "mt-2 flex max-w-full rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-highest px-2 py-1", children: [_jsx("svg", { "aria-hidden": true, width: "0", height: "0", className: "absolute", children: _jsxs("linearGradient", { id: gradient, children: [_jsx("stop", { stopColor: "var(--dc-premium-tier-2-purple-for-gradients)" }), _jsx("stop", { offset: "0.502368", stopColor: "var(--dc-premium-tier-2-purple-for-gradients-2)" }), _jsx("stop", { offset: "1", stopColor: "var(--dc-premium-tier-2-pink-for-gradients)" })] }) }), _jsx(Icon, { name: "nitro-wheel", size: 18, className: "shrink-0", fill: `url(#${gradient})` }), _jsxs("span", { className: "ml-1", children: ["Send longer messages with ", _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: onNitroClick, children: "Discord Nitro!" })] })] }))] }));
}
function hint(remaining) {
    if (remaining > 0)
        return `${remaining} characters remaining`;
    return remaining === 0 ? 'Message is at max length' : 'Message is too long';
}
