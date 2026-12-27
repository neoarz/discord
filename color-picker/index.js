'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { CustomColorPicker } from '../custom-color-picker/index.js';
import { Icon } from '../icon/index.js';
import { useSelectPopover } from '../select/index.js';
import { Tooltip } from '../tooltip/index.js';
const ROLE_COLORS = [
    '#1abc9c', '#2ecc71', '#3498db', '#9b59b6', '#e91e63', '#f1c40f', '#e67e22', '#e74c3c', '#95a5a6', '#607d8b',
    '#11806a', '#1f8b4c', '#206694', '#71368a', '#ad1457', '#c27c0e', '#a84300', '#992d22', '#979c9f', '#546e7a',
];
const ROLE_DEFAULT = '#99aab5';
function moveSwatch(event) {
    const { key, currentTarget, target } = event;
    if (key !== 'ArrowLeft' && key !== 'ArrowRight')
        return;
    if (!(target instanceof HTMLButtonElement) || !target.hasAttribute('data-swatch'))
        return;
    const swatches = [...currentTarget.querySelectorAll('button[data-swatch]:enabled')];
    const index = swatches.indexOf(target);
    event.preventDefault();
    event.stopPropagation();
    swatches.at((index + (key === 'ArrowLeft' ? -1 : 1)) % swatches.length)?.focus();
}
const SWATCH = 'dc-focus-ring relative flex cursor-pointer outline-offset-2 items-center justify-center rounded-[8px] border disabled:cursor-not-allowed disabled:opacity-30';
const LARGE = 'h-[50px] max-w-[70px] min-w-[60px] flex-1';
function getDarkness(hex) {
    const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
    return 1 - (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
}
function getMarkColor(hex) {
    return getDarkness(hex) > 0.2 ? 'text-white' : 'text-black';
}
export function ColorPicker({ color, defaultColor = ROLE_DEFAULT, defaultValue = defaultColor, colors = ROLE_COLORS, singleRow, disabled, open, onChange, className, ...props }) {
    const [picked, setPicked] = useState(defaultValue);
    const [isOpened, setIsOpened] = useState(false);
    const customRef = useRef(null);
    const current = (color ?? picked).toLowerCase();
    const isDefault = current === defaultColor.toLowerCase();
    const isCustom = !isDefault && !colors.some((swatch) => swatch.toLowerCase() === current);
    const half = Math.floor(colors.length / 2);
    const rows = singleRow ? [colors] : [colors.slice(0, half), colors.slice(half)];
    function change(next) {
        setPicked(next);
        onChange?.(next);
    }
    return (_jsxs(CloseOnLeave, { role: "group", className: cn('font-dc', className), isOpened: isOpened, onClose: () => setIsOpened(false), ...props, children: [_jsxs("div", { className: "flex flex-wrap gap-2.5", onKeyDown: moveSwatch, children: [!singleRow && (_jsxs(_Fragment, { children: [_jsx(Tooltip, { label: "Default", side: "bottom", children: _jsx("button", { "data-swatch": true, type: "button", "aria-label": "Default", "aria-pressed": isDefault, disabled: disabled, className: cn(SWATCH, LARGE, 'border-transparent', getMarkColor(defaultColor)), style: { backgroundColor: defaultColor }, onClick: () => change(defaultColor), children: isDefault && _jsx(Icon, { name: "checkmark-large", size: 26 }) }) }), _jsx(Tooltip, { label: "Custom Color", side: "bottom", children: _jsxs("button", { "data-swatch": true, ref: customRef, type: "button", "aria-label": "Custom Color", "aria-expanded": open || isOpened, disabled: disabled, className: cn(SWATCH, LARGE, isCustom ? getMarkColor(current) : 'text-white', isDefault ? 'border-dc-opacity-white-8 dc-light:border-dc-primary-500/10' : 'border-transparent'), style: { backgroundColor: isDefault ? undefined : current }, onClick: () => setIsOpened(!isOpened), children: [isCustom && _jsx(Icon, { name: "checkmark-large", size: 26 }), _jsx(Icon, { name: "pencil", size: 14, className: "absolute top-1 right-1" })] }) })] })), _jsx("div", { className: "flex min-w-0 flex-col gap-2.5", children: rows.map((row, index) => (_jsx("div", { role: singleRow ? 'listbox' : undefined, "aria-label": singleRow ? 'Pick a Color' : undefined, "aria-orientation": singleRow ? 'horizontal' : undefined, className: cn('flex', singleRow ? 'gap-2' : 'h-5 flex-wrap gap-2.5 overflow-clip [overflow-clip-margin:6px]'), children: row.map((swatch) => (_jsx("button", { "data-swatch": true, type: "button", "aria-label": swatch, role: singleRow ? 'option' : undefined, "aria-selected": singleRow ? swatch.toLowerCase() === current : undefined, "aria-pressed": singleRow ? undefined : swatch.toLowerCase() === current, disabled: disabled, className: cn(SWATCH, 'size-5 shrink-0 border-transparent', getMarkColor(swatch)), style: { backgroundColor: swatch }, onClick: () => change(swatch), children: swatch.toLowerCase() === current && _jsx(Icon, { name: "checkmark-large", size: 16 }) }, swatch))) }, index))) })] }), open && _jsx(CustomColorPicker, { className: "mt-2", color: current, onChange: change }), isOpened && !open && _jsx(ColorPickerPopover, { anchor: customRef, color: current, onChange: change })] }));
}
function ColorPickerPopover({ anchor, color, onChange }) {
    const ref = useRef(null);
    useSelectPopover(ref, anchor, undefined, false, 8);
    useEffect(() => ref.current?.querySelector('input:not([type=range])')?.focus(), []);
    return (_jsx("div", { ref: ref, popover: "manual", tabIndex: -1, className: "fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0", children: _jsx(CustomColorPicker, { color: color, onChange: onChange }) }));
}
const ROLE_GRADIENTS = [
    { name: 'fire', colors: ['#aa3b3b', '#ff4848'] },
    { name: 'golddust', colors: ['#d4843d', '#ffde90'] },
    { name: 'emerald', colors: ['#369876', '#71ff9e'] },
    { name: 'diamond', colors: ['#4cadd0', '#b2f9ff'] },
    { name: 'blurple', colors: ['#9e6bff', '#9fc1ff'] },
    { name: 'cupid', colors: ['#ff5dd6', '#ff9cbf'] },
    { name: 'rosegold', colors: ['#907575', '#ffcec6'] },
    { name: 'desert', colors: ['#9b8666', '#ffe1b4'] },
    { name: 'moss', colors: ['#749472', '#b3e1b9'] },
    { name: 'platinum', colors: ['#8799ae', '#f1f7ff'] },
    { name: 'plum', colors: ['#826bc2', '#b7a7f1'] },
    { name: 'rose', colors: ['#965f7f', '#ffaadc'] },
];
export function ColorPickerGradient({ value, defaultValue = ['#9e6bff', '#9fc1ff'], gradients = ROLE_GRADIENTS, disabled, onChange, className, ...props }) {
    const [picked, setPicked] = useState(defaultValue);
    const [start, end] = value ?? picked;
    const half = Math.floor(gradients.length / 2);
    function change(next) {
        setPicked(next);
        onChange?.(next);
    }
    return (_jsxs("div", { role: "group", className: cn('flex gap-2.5 font-dc', className), ...props, onKeyDown: (event) => {
            props.onKeyDown?.(event);
            if (!event.defaultPrevented)
                moveSwatch(event);
        }, children: [_jsxs("div", { className: "relative h-[50px] w-[154px] shrink-0", children: [_jsx("div", { className: "size-full rounded-[4px]", style: { background: `linear-gradient(90deg, ${start}, ${end})` } }), _jsxs("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-between px-2", children: [_jsx(GradientColorButton, { label: "Custom Gradient Start Color", color: start, disabled: disabled, onChange: (next) => change([next, end]) }), _jsx(GradientColorButton, { label: "Custom Gradient End Color", color: end, disabled: disabled, onChange: (next) => change([start, next]) })] })] }), _jsx("div", { className: "flex min-w-0 flex-col gap-2.5", children: [gradients.slice(0, half), gradients.slice(half)].map((row, index) => (_jsx("div", { className: "flex h-5 flex-wrap gap-2 overflow-clip [overflow-clip-margin:6px]", children: row.map(({ name, colors }) => {
                        const isSelected = colors.join().toLowerCase() === `${start},${end}`.toLowerCase();
                        return (_jsx("button", { "data-swatch": true, type: "button", "aria-label": name, "aria-pressed": isSelected, disabled: disabled, className: cn(SWATCH, 'h-5 w-10 shrink-0 border-0', getMarkColor(colors[0])), style: { background: `linear-gradient(180deg, ${colors.join()})` }, onClick: () => change(colors), children: isSelected && _jsx(Icon, { name: "checkmark-large", size: 16 }) }, name));
                    }) }, index))) })] }));
}
function GradientColorButton({ label, color, disabled, onChange }) {
    const [isOpened, setIsOpened] = useState(false);
    const ref = useRef(null);
    const isDark = getDarkness(color) > 0.1;
    return (_jsxs(CloseOnLeave, { className: "pointer-events-auto", isOpened: isOpened, onClose: () => setIsOpened(false), children: [_jsx(Tooltip, { label: label, side: "bottom", children: _jsx("button", { "data-swatch": true, ref: ref, type: "button", "aria-label": label, "aria-expanded": isOpened, disabled: disabled, className: cn('dc-focus-ring flex size-[34px] cursor-pointer items-center justify-center rounded-full disabled:cursor-not-allowed disabled:opacity-30', isDark ? 'bg-white text-white' : 'bg-black text-black'), onClick: () => setIsOpened(!isOpened), children: _jsx("span", { className: "flex size-8 items-center justify-center rounded-full shadow-[0_0_2px_rgb(0_0_0/0.05),0_0_13px_rgb(0_0_0/0.15)]", style: { backgroundColor: color }, children: _jsx(Icon, { name: "eye-dropper", size: 14 }) }) }) }), isOpened && _jsx(ColorPickerPopover, { anchor: ref, color: color, onChange: onChange })] }));
}
function CloseOnLeave({ isOpened, onClose, ...props }) {
    return (_jsx("div", { onBlur: ({ currentTarget, relatedTarget }) => !currentTarget.contains(relatedTarget) && onClose(), onKeyDown: (event) => {
            if (event.key !== 'Escape' || !isOpened)
                return;
            event.stopPropagation();
            event.currentTarget.querySelector('[aria-expanded=true]')?.focus();
            onClose();
        }, ...props }));
}
