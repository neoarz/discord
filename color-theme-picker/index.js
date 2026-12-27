'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { movePickerFocus, ThemePickerTile } from '../theme-picker/index.js';
import { Tooltip } from '../tooltip/index.js';
import { COLOR_THEME_PICKER_THEMES } from './color-theme-picker-themes.js';
export { COLOR_THEME_PICKER_THEMES };
const SHADES = {
    light: 'linear-gradient(var(--dc-opacity-white-48), var(--dc-opacity-white-48))',
    dark: 'linear-gradient(var(--dc-opacity-black-20), var(--dc-opacity-black-20))',
    custom: 'linear-gradient(var(--custom-theme-shade), var(--custom-theme-shade))',
};
export function colorThemePickerBackground({ background, appearance }) {
    return `${SHADES[appearance]}, ${background}`;
}
export function ColorThemePicker({ themes = COLOR_THEME_PICKER_THEMES, defaultValue, custom, actions, onSelect, className }) {
    const [selected, setSelected] = useState(defaultValue);
    function pick(name) {
        setSelected(name);
        onSelect?.(name);
    }
    return (_jsxs("div", { className: cn('font-dc', actions && 'rounded-[12px] border border-dc-border-normal bg-dc-background-base-lower p-6', className), children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsxs("h4", { className: "flex items-center gap-0.5 text-[16px]/[20px] font-semibold text-dc-text", children: ["Color Themes", _jsx(Tooltip, { label: "Exclusive to Nitro", children: _jsx(Icon, { name: "nitro-wheel", size: 16 }) })] }), _jsx("p", { className: "text-[14px]/[18px] text-dc-text-subtle", children: actions ? _jsxs(_Fragment, { children: ["Unlock more themes with ", _jsx("a", { className: "text-dc-text-link hover:underline", href: "https://discord.com/nitro", children: "Nitro" }), "."] }) : 'Make Discord yours. Only with Nitro.' })] }), actions && _jsx("div", { className: "flex shrink-0 gap-3", children: actions })] }), _jsxs("div", { role: "radiogroup", "aria-orientation": "horizontal", onKeyDown: movePickerFocus, "aria-label": "Color Themes", className: "flex flex-wrap gap-2 pt-6", children: [_jsxs("span", { className: "relative", children: [_jsx(ThemePickerTile, { label: "Custom Theme", tabIndex: 0, showSelectionCircle: Boolean(custom) && selected === 'Custom Theme', background: custom && `${SHADES.custom}, ${custom}`, className: "flex items-center justify-center text-dc-interactive-icon shadow-[inset_0_0_0_1px_var(--dc-border-strong)] [--custom-theme-shade:var(--dc-opacity-black-40)] dc-light:[--custom-theme-shade:var(--dc-background-mod-subtle)]", onClick: () => (custom ? pick('Custom Theme') : onSelect?.('Custom Theme')), children: _jsx(Icon, { name: "paint-palette", className: cn('drop-shadow-[0_1px_4px_rgb(0_0_0/.14)]', custom && 'text-white') }) }), !custom && _jsx(NewRing, {})] }), themes.map((theme, index) => (_jsx(ThemePickerTile, { tabIndex: index === 0 ? 0 : undefined, label: theme.name, selected: theme.name === selected, background: colorThemePickerBackground(theme), onClick: () => pick(theme.name) }, theme.name)))] })] }));
}
function NewRing() {
    const id = useId();
    return (_jsxs("svg", { "aria-hidden": true, viewBox: "0 0 68 68", fill: "none", className: "pointer-events-none absolute -top-1 -left-1 size-14 drop-shadow-[0_0_4px_rgb(180_115_245/.44)]", children: [_jsx("rect", { x: "4", y: "4", width: "60", height: "60", rx: "8", stroke: `url(#${id})`, strokeWidth: "2" }), _jsxs("linearGradient", { id: id, x1: "34", y1: "2", x2: "34", y2: "65.75", gradientUnits: "userSpaceOnUse", children: [_jsx("stop", { stopColor: "#b473f5" }), _jsx("stop", { offset: "1", stopColor: "#e292aa" })] })] }));
}
