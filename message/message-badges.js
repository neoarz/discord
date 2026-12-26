'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const BADGE_CLASS = 'dc-focus-ring relative top-px ml-1 inline-flex cursor-pointer align-top indent-0';
export function MessageNewMemberBadge({ className, ...props }) {
    return (_jsx(Tooltip, { label: "I'm new here, say hi!", children: _jsx("button", { "data-discord-name-badge": true, type: "button", "aria-label": "I'm new here, say hi!", className: cn(BADGE_CLASS, 'size-5 rounded-[4px] text-dc-text-feedback-positive', className), ...props, children: _jsx(Icon, { name: "new-user", size: 20 }) }) }));
}
export function MessageLinkedRoleBadge({ name, color = 'var(--dc-primary-300)', className, ...props }) {
    return (_jsx(Tooltip, { label: "Click to view", children: _jsxs("button", { "data-discord-name-badge": true, type: "button", className: cn(BADGE_CLASS, 'items-center rounded-[12px] bg-dc-background-mod-normal py-0.5 pr-2 pl-1 text-dc-interactive-text-active hover:text-dc-interactive-text-hover dc-light:text-dc-channels', className), ...props, children: [_jsx("span", { className: "mr-1 flex size-4 items-center justify-center rounded-full text-white", style: { background: color }, children: _jsx(Icon, { name: "link", size: 12 }) }), _jsx("span", { className: "max-w-[150px] truncate text-[12px]/[16px] font-semibold text-dc-text-strong", children: name })] }) }));
}
