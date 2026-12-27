'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { KeyCombo } from '../key-combo/index.js';
import { ServerIcon } from '../server-icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const SIZES = { sm: 'h-6', md: 'h-8', lg: 'h-10' };
export function TitleBar({ platform = 'macos', title, icon, iconUrl, size = 'md', history, tabs, onWindowAction, className, children, ...props }) {
    const isMac = platform === 'macos';
    function maximize(event) {
        if (!(event.target instanceof Element) || event.target.closest('button'))
            return;
        if (event.target === event.currentTarget || event.target.closest('[data-window-title], [data-channel-tabs]'))
            onWindowAction?.('maximize');
    }
    return (_jsxs("header", { className: cn('relative flex shrink-0 items-center justify-between gap-2 bg-dc-background-base-lowest font-dc text-dc-text select-none', SIZES[size], isMac && 'pr-3', className), onDoubleClick: maximize, ...props, children: [title && !tabs && (_jsx("div", { "data-window-title": "", className: "absolute inset-0 flex items-center justify-center", children: _jsxs("div", { className: "inline-flex max-w-1/2 items-center justify-center gap-2 text-[14px]/[18px] font-medium", children: [icon ? _jsx(Icon, { name: icon, size: 18, className: "shrink-0" }) : _jsx(ServerIcon, { name: title, src: iconUrl, size: 16, className: "shrink rounded-[4px] font-normal" }), _jsx("span", { className: "truncate", children: title })] }) })), _jsxs("div", { className: cn('relative z-1 flex items-center gap-2 self-stretch', tabs && 'min-w-0 flex-1'), children: [isMac && _jsx(TrafficLights, { className: size === 'lg' ? 'pl-3.5' : 'pl-[9px]' }), history && _jsx("div", { className: cn(!isMac && 'flex min-w-[72px] justify-center'), children: history }), tabs] }), _jsxs("div", { className: "relative z-1 flex shrink-0 items-center gap-3", children: [children, !isMac && _jsx(WindowButtons, { size: size, hasDivider: Boolean(children), onAction: onWindowAction })] })] }));
}
/** macOS draws these itself. They end 86 pixels from the edge, above the icons of the channel list. */
function TrafficLights({ className }) {
    return (_jsx("span", { "aria-hidden": true, className: cn('-mr-2 flex w-[86px] shrink-0 items-center gap-[9px]', className), children: ['bg-[#ff5f57]', 'bg-[#febc2e]', 'bg-[#28c840]'].map((color) => _jsx("span", { className: cn('size-3.5 rounded-full shadow-[inset_0_0_0_0.5px_#0000001f]', color) }, color)) }));
}
const WINDOW_BUTTON_CLASS = 'flex cursor-pointer items-center justify-center';
const WINDOW_BUTTON_SIZES = { sm: { button: 'size-6', divider: 'before:h-3' }, md: { button: 'size-8', divider: 'before:h-5' }, lg: { button: 'size-10', divider: 'before:h-7' } };
const PLAIN_WINDOW_BUTTON_CLASS = 'hover:bg-dc-interactive-background-hover hover:text-dc-interactive-text-hover active:bg-dc-interactive-background-active active:text-dc-interactive-text-active';
function WindowButtons({ size, hasDivider, onAction }) {
    const { button, divider } = WINDOW_BUTTON_SIZES[size];
    return (_jsxs("div", { className: cn('flex items-center justify-end gap-1 text-dc-interactive-text', hasDivider && ['before:mx-1 before:block before:border-l before:border-dc-border-subtle', divider]), children: [_jsx("button", { type: "button", tabIndex: -1, "aria-label": "Minimize", className: cn(WINDOW_BUTTON_CLASS, button, PLAIN_WINDOW_BUTTON_CLASS), onClick: () => onAction?.('minimize'), children: _jsx("svg", { width: "12", height: "12", viewBox: "0 0 12 12", "aria-hidden": true, children: _jsx("rect", { fill: "currentColor", width: "10", height: "1", x: "1", y: "6" }) }) }), _jsx("button", { type: "button", tabIndex: -1, "aria-label": "Maximize", className: cn(WINDOW_BUTTON_CLASS, button, PLAIN_WINDOW_BUTTON_CLASS), onClick: () => onAction?.('maximize'), children: _jsx("svg", { width: "12", height: "12", viewBox: "0 0 12 12", "aria-hidden": true, children: _jsx("rect", { width: "9", height: "9", x: "1.5", y: "1.5", fill: "none", stroke: "currentColor" }) }) }), _jsx("button", { type: "button", tabIndex: -1, "aria-label": "Close", className: cn(WINDOW_BUTTON_CLASS, button, 'hover:bg-dc-control-critical-primary-background hover:text-dc-control-critical-primary-text'), onClick: () => onAction?.('close'), children: _jsx("svg", { width: "12", height: "12", viewBox: "0 0 12 12", "aria-hidden": true, children: _jsx("polygon", { fill: "currentColor", fillRule: "evenodd", points: "11 1.576 6.583 6 11 10.424 10.424 11 6 6.583 1.576 11 1 10.424 5.417 6 1 1.576 1.576 1 6 5.417 10.424 1" }) }) })] }));
}
const BUTTON_CLASS = 'dc-focus-ring relative flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[6px]';
export function TitleBarHistory({ platform = 'macos', canGoBack = true, canGoForward, onBack, onForward, onSearch }) {
    const windows = platform === 'windows';
    const keys = windows ? 'windows' : 'mac';
    const directions = [
        { icon: 'arrow-large-left', label: 'Go back', shortcut: windows ? 'alt+left' : 'mod+[', enabled: canGoBack, onClick: onBack },
        { icon: 'arrow-large-right', label: 'Go forward', shortcut: windows ? 'alt+right' : 'mod+]', enabled: canGoForward, onClick: onForward },
    ];
    return (_jsxs("div", { className: cn('flex items-center', !windows && 'gap-2', !windows && onSearch && 'pr-2'), children: [_jsx("div", { className: windows ? 'flex w-[72px] shrink-0 items-center justify-center gap-2' : 'contents', children: directions.map(({ icon, label, shortcut, enabled, onClick }) => (_jsx(Tooltip, { label: enabled ? _jsxs(_Fragment, { children: [label, _jsx(KeyCombo, { shortcut: shortcut, platform: keys, className: "mt-1 justify-center" })] }) : null, side: "bottom", children: _jsx("button", { type: "button", "aria-label": label, disabled: !enabled, className: cn(BUTTON_CLASS, 'text-dc-interactive-icon enabled:hover:bg-dc-interactive-background-hover enabled:hover:text-dc-interactive-icon-hover enabled:active:bg-dc-interactive-background-active enabled:active:text-dc-interactive-icon-active disabled:cursor-default disabled:opacity-30'), onClick: onClick, children: _jsx(Icon, { name: icon, size: 16 }) }) }, icon))) }), onSearch && (_jsx("div", { className: windows ? 'ml-1.5 flex shrink-0 px-2' : 'contents', children: _jsx(Tooltip, { label: _jsxs(_Fragment, { children: ["Search", _jsx(KeyCombo, { shortcut: "mod+k", platform: keys, className: "mt-1 justify-center" })] }), side: "bottom", children: _jsx("button", { type: "button", "aria-label": "Search", className: cn(BUTTON_CLASS, 'text-dc-icon-muted hover:bg-dc-interactive-background-hover hover:text-dc-interactive-icon-hover active:bg-dc-interactive-background-active active:text-dc-interactive-icon-active'), onClick: onSearch, children: _jsx(Icon, { name: "magnifying-glass", size: 16 }) }) }) }))] }));
}
const UNREAD_CUTOUT = 'radial-gradient(circle at 13.5px 13.5px, transparent 4.5px, #000 5px)';
export function TitleBarButton({ icon, label, variant, selected, unread, hovered, className, ...props }) {
    return (_jsx(Tooltip, { label: label, side: "bottom", children: _jsxs("button", { type: "button", "aria-label": label, "data-discord-hovered": hovered || undefined, className: cn(BUTTON_CLASS, 'text-dc-icon-muted enabled:dc-hover:bg-dc-interactive-background-hover enabled:dc-hover:text-dc-interactive-icon-hover enabled:active:bg-dc-interactive-background-active enabled:active:text-dc-interactive-icon-active disabled:cursor-default disabled:opacity-50', !props.disabled && (selected || props['aria-expanded'] === true || props['aria-expanded'] === 'true') && 'text-dc-interactive-icon-active', variant === 'success' && 'text-dc-green-360 enabled:dc-hover:text-dc-green-360', className), ...props, children: [_jsx(Icon, { name: icon, size: 18, style: unread ? { mask: UNREAD_CUTOUT } : undefined }), unread && _jsx("span", { className: "absolute right-[4.5px] bottom-[4.5px] size-1.5 rounded-full bg-dc-background-feedback-notification" })] }) }));
}
