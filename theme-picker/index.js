'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useSyncExternalStore } from 'react';
import { cn } from '../utils.js';
import { Icon, IconCircleCheck } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const TILES = {
    light: { label: 'Light', className: 'bg-white' },
    ash: { label: 'Ash', className: 'bg-dc-primary-600' },
    dark: { label: 'Dark', className: 'bg-dc-plum-20' },
    onyx: { label: 'Onyx', className: 'bg-black' },
    system: { label: 'Sync with computer' },
};
const ALL = ['light', 'ash', 'dark', 'onyx', 'system'];
const DARK_QUERY = '(prefers-color-scheme: dark)';
function subscribeToSystemTheme(notify) {
    const query = window.matchMedia(DARK_QUERY);
    query.addEventListener('change', notify);
    return () => query.removeEventListener('change', notify);
}
/** Horizontal radio groups move focus without changing the choice. */
export function movePickerFocus(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')
        return;
    event.preventDefault();
    event.stopPropagation();
    const items = [...event.currentTarget.querySelectorAll('[role="radio"]:not(:disabled)')];
    const index = items.findIndex((item) => item === event.target);
    const step = event.key === 'ArrowRight' ? 1 : -1;
    if (index >= 0)
        items.at((index + step) % items.length)?.focus();
}
export function ThemePicker({ title = 'Default Themes', themes = ALL, systemTheme, defaultValue, onSelect, children, className }) {
    const [selected, setSelected] = useState(defaultValue);
    const dark = useSyncExternalStore(subscribeToSystemTheme, () => window.matchMedia(DARK_QUERY).matches, () => true);
    const system = systemTheme ?? (dark ? 'dark' : 'light');
    return (_jsxs("div", { className: "font-dc", children: [_jsx("h4", { className: "text-[16px]/[20px] font-semibold text-dc-text", children: title }), _jsxs("div", { role: "radiogroup", "aria-orientation": "horizontal", onKeyDown: movePickerFocus, "aria-label": title, className: cn('flex flex-wrap gap-2 pt-6', className), children: [themes.map((theme, index) => (_jsx(ThemePickerTile, { tabIndex: index === 0 ? 0 : undefined, label: TILES[theme].label, selected: theme === selected, className: cn('flex items-center justify-center shadow-[inset_0_0_0_1px_var(--dc-interactive-text)]', TILES[theme === 'system' ? system : theme].className), onClick: () => {
                            setSelected(theme);
                            onSelect?.(theme);
                        }, children: theme === 'system' && _jsx(Icon, { "data-discord-theme": system, name: "refresh", className: "text-dc-interactive-icon" }) }, theme))), children] })] }));
}
export function ThemePickerTile({ label, selected, showSelectionCircle, tabIndex, locked, badge, disabled, background, className, onClick, children }) {
    return (_jsx(Tooltip, { label: label, children: _jsxs("span", { className: "relative block size-12", children: [_jsx("button", { type: "button", role: "radio", tabIndex: tabIndex ?? (selected === false ? -1 : 0), "aria-checked": selected ?? false, "aria-label": label, disabled: disabled, className: cn('block size-full overflow-hidden rounded-[8px] dc-focus-ring disabled:pointer-events-none disabled:opacity-20', selected ? 'cursor-default' : 'cursor-pointer', className), style: { background }, onClick: selected ? undefined : onClick, children: children }), (selected || showSelectionCircle) && (_jsx("span", { "aria-hidden": true, className: "pointer-events-none absolute -inset-0.5 rounded-[8px] shadow-[inset_0_0_0_4px_var(--dc-brand-500)]", children: _jsx(IconCircleCheck, { className: "absolute -top-1.5 -right-1.5 text-dc-brand-500" }) })), badge && !selected && _jsx("span", { "aria-hidden": true, className: "absolute -top-1.5 -right-1.5 z-2 size-[18px] rounded-full bg-dc-red-430 bg-content-box p-px shadow-[inset_0_0_0_2px_var(--dc-background-base-low)]" }), locked && (_jsx("span", { "aria-hidden": true, className: "absolute right-0 bottom-0 z-2 flex size-[18px] items-center justify-center rounded-full bg-dc-background-base-low text-dc-icon-strong", children: _jsx(Icon, { name: "lock", size: 10 }) }))] }) }));
}
