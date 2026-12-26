'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Icon, IconCircleCheck } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const TILES = {
    light: { label: 'Light', className: 'bg-white' },
    ash: { label: 'Ash', className: 'bg-dc-primary-600' },
    dark: { label: 'Dark', className: 'bg-dc-plum-20' },
    onyx: { label: 'Onyx', className: 'bg-black' },
    // The computer's theme is the one around the tile.
    system: { label: 'Sync with computer', className: 'bg-dc-primary-600 dc-light:bg-white dc-dark:bg-dc-plum-20 dc-onyx:bg-black' },
};
const ALL = ['light', 'ash', 'dark', 'onyx', 'system'];
export function ThemePicker({ title = 'Default Themes', themes = ALL, defaultValue, onSelect, children, className }) {
    const [selected, setSelected] = useState(defaultValue);
    return (_jsxs("div", { className: "font-dc", children: [_jsx("h4", { className: "text-[16px]/[20px] font-semibold text-dc-text", children: title }), _jsxs("div", { role: "radiogroup", "aria-label": title, className: cn('flex flex-wrap gap-2 pt-6', className), children: [themes.map((theme) => (_jsx(ThemePickerTile, { label: TILES[theme].label, selected: theme === selected, className: cn('flex items-center justify-center shadow-[inset_0_0_0_1px_var(--dc-interactive-text)]', TILES[theme].className), onClick: () => {
                            setSelected(theme);
                            onSelect?.(theme);
                        }, children: theme === 'system' && _jsx(Icon, { name: "refresh", className: "text-dc-interactive-icon" }) }, theme))), children] })] }));
}
export function ThemePickerTile({ label, selected, locked, badge, disabled, background, className, onClick, children }) {
    return (_jsx(Tooltip, { label: label, children: _jsxs("span", { className: "relative block size-12", children: [_jsx("button", { type: "button", role: "radio", "aria-checked": selected ?? false, "aria-label": label, disabled: disabled, className: cn('block size-full overflow-hidden rounded-[8px] dc-focus-ring disabled:pointer-events-none disabled:opacity-20', selected ? 'cursor-default' : 'cursor-pointer', className), style: { background }, onClick: onClick, children: children }), selected && (_jsx("span", { "aria-hidden": true, className: "pointer-events-none absolute -inset-0.5 rounded-[8px] shadow-[inset_0_0_0_4px_var(--dc-brand-500)]", children: _jsx(IconCircleCheck, { className: "absolute -top-1.5 -right-1.5 text-dc-brand-500" }) })), badge && !selected && _jsx("span", { "aria-hidden": true, className: "absolute -top-1.5 -right-1.5 z-2 size-[18px] rounded-full bg-dc-red-430 bg-content-box p-px shadow-[inset_0_0_0_2px_var(--dc-background-base-low)]" }), locked && (_jsx("span", { "aria-hidden": true, className: "absolute right-0 bottom-0 z-2 flex size-[18px] items-center justify-center rounded-full bg-dc-background-base-low text-dc-icon-strong", children: _jsx(Icon, { name: "lock", size: 10 }) }))] }) }));
}
