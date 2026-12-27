'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { TextInput, TextInputButton } from '../text-input/index.js';
const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
function toHsv(hex) {
    const code = HEX.exec(hex.trim())?.[1];
    if (!code)
        return undefined;
    const digits = code.length === 3 ? code.replace(/./g, '$&$&') : code;
    const [red = 0, green = 0, blue = 0] = [0, 2, 4].map((start) => parseInt(digits.slice(start, start + 2), 16) / 255);
    const brightness = Math.max(red, green, blue);
    const range = brightness - Math.min(red, green, blue);
    const sector = { [blue]: (red - green) / range + 4, [green]: (blue - red) / range + 2, [red]: ((green - blue) / range + 6) % 6 }[brightness] ?? 0;
    return { hue: range === 0 ? 0 : sector * 60, saturation: brightness === 0 ? 0 : range / brightness, brightness };
}
function toHex({ hue, saturation, brightness }) {
    const channel = (offset) => {
        const sector = (offset + hue / 60) % 6;
        const value = brightness * (1 - saturation * Math.max(0, Math.min(sector, 4 - sector, 1)));
        return Math.round(value * 255).toString(16).padStart(2, '0');
    };
    return `#${channel(5)}${channel(3)}${channel(1)}`;
}
const STEPS = { ArrowLeft: [-0.01, 0], ArrowRight: [0.01, 0], ArrowUp: [0, 0.01], ArrowDown: [0, -0.01] };
const clamp = (value) => Math.min(1, Math.max(0, value));
export function CustomColorPicker({ color, defaultColor = '#5865f2', suggestedColors = [], eagerUpdate = false, onChange, onPickFromScreen, className, ...props }) {
    const [picked, setPicked] = useState(() => toHsv(defaultColor) ?? { hue: 0, saturation: 0, brightness: 0 });
    const [draft, setDraft] = useState();
    const [dragging, setDragging] = useState(false);
    const [previous, setPrevious] = useState(color);
    if (previous !== color) {
        setPrevious(color);
        if (color?.toLowerCase() !== toHex(picked))
            setDraft(undefined);
        if (color && color.toLowerCase() !== toHex(picked)) {
            setPicked(toHsv(color) ?? picked);
            setDragging(false);
        }
    }
    const outside = dragging || color === undefined || color.toLowerCase() === toHex(picked) ? undefined : toHsv(color);
    const current = outside ?? picked;
    const hex = toHex(current);
    function change(next, preview = false) {
        setPicked(next);
        if (!preview || eagerUpdate)
            onChange?.(toHex(next));
    }
    function startDrag({ currentTarget, pointerId }) {
        currentTarget.setPointerCapture(pointerId);
        setDraft(undefined);
        setDragging(true);
        setPicked(current);
    }
    function finishDrag() {
        if (dragging && !eagerUpdate)
            onChange?.(hex);
        setDragging(false);
    }
    function moveOnField(event) {
        const { currentTarget, clientX, clientY, buttons, pointerId, type } = event;
        if (buttons !== 1)
            return;
        if (type === 'pointerdown')
            startDrag(event);
        else if (!currentTarget.hasPointerCapture(pointerId))
            return;
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        change({ ...current, saturation: clamp((clientX - left) / width), brightness: 1 - clamp((clientY - top) / height) }, true);
    }
    function handleKeyDown(event) {
        const step = STEPS[event.key];
        if (!step)
            return;
        event.preventDefault();
        change({ ...current, saturation: clamp(current.saturation + step[0]), brightness: clamp(current.brightness + step[1]) });
    }
    return (_jsxs("div", { role: "group", "aria-label": "Pick a Color", className: cn('flex w-[254px] flex-col gap-4 rounded-[4px] border border-dc-border-subtle bg-dc-background-base-low p-4 font-dc shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]', className), style: { '--picker-hue': `hsl(${current.hue} 100% 50%)` }, ...props, children: [_jsxs("div", { children: [_jsx("div", { role: "slider", tabIndex: 0, "aria-label": "Saturation and brightness", "aria-valuenow": Math.round(current.saturation * 100), "aria-valuetext": `Saturation ${Math.round(current.saturation * 100)}%, brightness ${Math.round(current.brightness * 100)}%`, className: "dc-focus-ring relative h-[150px] cursor-crosshair touch-none rounded-[3px] bg-(--picker-hue) bg-[linear-gradient(to_top,#000,transparent),linear-gradient(to_right,#fff,transparent)]", onPointerDown: moveOnField, onPointerMove: moveOnField, onPointerUp: finishDrag, onPointerCancel: () => setDragging(false), onKeyDown: handleKeyDown, children: _jsx("span", { className: "absolute size-1 -translate-1/2 rounded-full shadow-[0_0_0_1.5px_#fff,inset_0_0_1px_1px_rgb(0_0_0/0.3),0_0_1px_2px_rgb(0_0_0/0.4)]", style: { left: `${current.saturation * 100}%`, top: `${(1 - current.brightness) * 100}%` } }) }), _jsxs("div", { className: "relative my-2 h-2 rounded-[3px] bg-[linear-gradient(to_right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)]", children: [_jsx("input", { type: "range", "aria-label": "Hue", min: 0, max: 359, value: Math.round(current.hue), className: "peer absolute inset-0 m-0 size-full cursor-crosshair opacity-0", onPointerDown: startDrag, onPointerUp: finishDrag, onPointerCancel: () => setDragging(false), onChange: ({ currentTarget }) => change({ ...current, hue: currentTarget.valueAsNumber }, dragging) }), _jsx("span", { className: "pointer-events-none absolute -top-[3px] h-4 w-2 -translate-x-0.5 rounded-[3px] bg-white shadow-[0_0_2px_rgb(0_0_0/0.6)] outline-dc-focus-ring peer-focus-visible:outline-2", style: { left: `${(current.hue / 360) * 100}%` } })] })] }), _jsx(TextInput, { "aria-label": "Hex color code", prefix: "#", maxLength: 6, value: draft ?? hex.slice(1), onChange: ({ currentTarget: { value } }) => {
                    const next = toHsv(value);
                    setDraft(value);
                    if (next)
                        change(next);
                }, onPaste: (event) => {
                    const pasted = event.clipboardData.getData('text').trim().replace(/^#/, '');
                    const next = toHsv(pasted);
                    if (!next)
                        return;
                    event.preventDefault();
                    setDraft(pasted);
                    change(next);
                }, onBlur: () => setDraft(undefined), trailing: onPickFromScreen && _jsx(TextInputButton, { icon: "eye-dropper", "aria-label": "Pick a color from the page", onClick: onPickFromScreen }) }), suggestedColors.length > 0 && (_jsx("div", { className: "flex flex-wrap justify-center gap-3", children: suggestedColors.map((suggested) => (_jsx("button", { type: "button", "aria-label": `Color ${suggested}`, className: "dc-focus-ring size-[34px] cursor-pointer rounded-[4px] border border-dc-primary-400", style: { backgroundColor: suggested }, onClick: () => change(toHsv(suggested) ?? current) }, suggested))) }))] }));
}
