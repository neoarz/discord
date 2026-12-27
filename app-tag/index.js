'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const TYPES = {
    app: { label: 'App' },
    official: { label: 'Official' },
    server: { label: 'Server' },
    'original-poster': { label: 'OP', className: 'mt-[2.5px] bg-dc-brand-260 text-dc-brand-560' },
    staff: { label: 'Discord Staff' },
    'not-staff': { label: 'Not Staff', className: 'bg-dc-notice-background-warning text-dc-notice-text-warning' },
};
export function AppTag({ type = 'app', verified = type === 'official', inverted, size = 'md', className, children, ...props }) {
    const look = TYPES[type];
    const verifiedLabel = type === 'official' ? 'Official Discord Message' : 'Verified App';
    const tag = (_jsxs("span", { role: "img", "aria-label": verified ? verifiedLabel : look.label, className: cn('relative top-[1.6px] mt-[2px] ml-1 inline-flex h-[15px] shrink-0 items-center rounded-[4px] bg-dc-background-brand px-[4.4px] align-top indent-0 text-[10px] text-white uppercase', inverted && 'bg-white text-dc-brand-500', look.className, size === 'sm' && 'top-0 mt-0 h-4 px-1', className), ...props, children: [verified && _jsx(Tooltip, { label: verifiedLabel, children: _jsx(Icon, { name: "checkmark-small-bold", size: 16, className: cn('text-white', size === 'sm' ? '-ml-0.5' : 'mt-[-0.32px] ml-[-3.2px]') }) }), children, _jsx("span", { className: cn('font-semibold', size === 'sm' ? 'text-[12px]/[16px]' : 'text-[12.8px]/[15px]'), children: look.label })] }));
    return type === 'original-poster' ? _jsx(Tooltip, { label: "Original Poster", children: tag }) : tag;
}
