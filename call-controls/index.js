'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Popout } from '../popout/index.js';
import { Tooltip } from '../tooltip/index.js';
/** Holds CallControlsSections and wide CallControlsButtons side by side. */
export function CallControls({ className, ...props }) {
    return _jsx("div", { role: "toolbar", "data-discord-theme": "onyx", className: cn('flex w-fit items-center gap-3 font-dc', className), ...props });
}
export function CallControlsSection({ className, ...props }) {
    return _jsx("div", { className: cn('flex items-center justify-center gap-2 rounded-[12px] border border-dc-border-muted bg-dc-background-surface-high p-1', className), ...props });
}
const VARIANTS = {
    default: 'text-white dc-hover:bg-white/10',
    active: 'bg-white text-dc-primary-860 dc-hover:bg-dc-primary-130',
    success: 'bg-dc-opacity-green-12 text-dc-green-300 dc-hover:bg-dc-opacity-green-24 active:bg-dc-opacity-green-36',
    danger: 'bg-dc-opacity-red-12 text-dc-red-400 dc-hover:bg-dc-opacity-red-16 active:bg-dc-opacity-red-24',
    join: 'bg-dc-green-360 text-white',
    disconnect: 'bg-dc-control-critical-primary-background text-dc-control-critical-primary-text dc-hover:bg-dc-control-critical-primary-background-hover active:bg-dc-control-critical-primary-background-active',
};
const BUTTON_CLASS = 'dc-focus-ring flex cursor-pointer items-center justify-center transition-[background-color,color] duration-150 ease-in-out disabled:cursor-not-allowed disabled:opacity-50';
export function CallControlsButton({ icon, label, variant = 'default', menu, open, wide, hovered, className, onClick, ...props }) {
    const [layer, setLayer] = useState(null);
    const camera = icon === 'video' || icon === 'video-slash' || icon === 'video-deny';
    const button = (_jsx(Tooltip, { label: label, children: _jsx("button", { type: "button", "aria-label": label, "data-discord-hovered": hovered || undefined, className: cn(BUTTON_CLASS, 'rounded-[8px] p-2.5', VARIANTS[variant], wide && !menu && 'rounded-[12px] border border-dc-border-muted px-[22px] py-3.5', menu && !wide && 'rounded-r-none', menu && variant === 'default' && 'group-hover/pair:not-hover:not-data-discord-hovered:bg-dc-background-mod-muted group-has-[div:popover-open]/pair:not-hover:bg-dc-background-mod-muted', className), onClick: (event) => {
                if (menu)
                    event.stopPropagation();
                onClick?.(event);
            }, ...props, children: _jsx(Icon, { name: icon, size: 20 }) }) }));
    if (!menu)
        return button;
    return (_jsx("span", { className: cn('group/pair flex', wide && 'rounded-[12px] border border-dc-border-muted bg-dc-green-360 px-1'), children: _jsx(Popout, { side: "top", align: camera && !wide ? 'end' : 'center', spacing: camera && !wide ? 16 : 8, open: open, content: _jsx("div", { ref: setLayer, className: "contents", children: menu }), children: _jsxs("span", { className: "flex", children: [button, _jsx("button", { type: "button", "aria-label": camera ? 'More Camera Options' : 'More Options', "aria-haspopup": "menu", "aria-expanded": layer !== null, className: cn(BUTTON_CLASS, VARIANTS[variant], wide ? 'w-6 rounded-[8px]' : 'ml-px w-5 rounded-r-[8px]', variant === 'default' && 'group-hover/pair:not-hover:bg-dc-background-mod-muted group-has-[div:popover-open]/pair:bg-white/10!', variant === 'success' && 'group-has-[div:popover-open]/pair:bg-dc-opacity-green-24', variant === 'danger' && 'group-has-[div:popover-open]/pair:bg-dc-opacity-red-16'), children: _jsx(Icon, { name: "chevron-small-down", size: 16, className: "group-has-[div:popover-open]/pair:rotate-180" }) })] }) }) }));
}
