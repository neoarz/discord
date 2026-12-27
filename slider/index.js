'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { TooltipBubble } from '../tooltip/index.js';
const GROWN = '[--bar-size:6px] [--grabber-size:20px]';
const THUMB = '[&::-webkit-slider-thumb]:size-(--grabber-size) [&::-webkit-slider-thumb]:transition-[width,height] [&::-webkit-slider-thumb]:duration-100 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-dc-border-normal [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-dc-low [&::-webkit-slider-thumb]:cursor-ew-resize disabled:[&::-webkit-slider-thumb]:cursor-not-allowed focus-visible:[&::-webkit-slider-thumb]:outline-4 focus-visible:[&::-webkit-slider-thumb]:outline-dc-focus-ring';
export function Slider({ value, defaultValue, min = 0, max = 100, step = 1, markers: unsortedMarkers, snap = false, defaultMarker, formatMarker = String, formatValue, open, onChange, onKeyDown, className, disabled, ...props }) {
    const [moved, setMoved] = useState(defaultValue ?? min);
    const [isDragged, setIsDragged] = useState(false);
    const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
    const isActive = !disabled && (open || isDragged || isKeyboardFocused);
    const markers = unsortedMarkers && [...unsortedMarkers].sort((a, b) => a - b);
    const stops = snap && markers && markers.length > 1 ? markers : undefined;
    const selected = value ?? moved;
    const index = stops ? closestIndex(stops, selected) : 0;
    const current = stops?.[index] ?? onStep(selected, min, max, step);
    function percentage(number) {
        return max === min ? 0 : Math.min(100, Math.max(0, ((number - min) / (max - min)) * 100));
    }
    const percent = percentage(current);
    const style = { '--slider-value': `${percent}%` };
    function change(next) {
        if (next === current)
            return;
        setMoved(next);
        onChange?.(next);
    }
    function handleChange({ currentTarget }) {
        const next = currentTarget.valueAsNumber;
        change(stops?.[closestIndex(stops, next)] ?? next);
    }
    function handleKeyDown(event) {
        onKeyDown?.(event);
        if (!stops || event.defaultPrevented)
            return;
        const right = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1;
        const keys = {
            ArrowUp: index + 1, ArrowDown: index - 1, ArrowRight: index + right, ArrowLeft: index - right,
            Home: 0, End: stops.length - 1, PageUp: index + 1, PageDown: index - 1,
        };
        const target = keys[event.key];
        if (target === undefined)
            return;
        event.preventDefault();
        change(stops[target] ?? current);
    }
    return (_jsxs("div", { className: cn('relative w-full [--bar-size:4px] [--grabber-size:16px]', !disabled && 'hover:[--bar-size:6px] hover:[--grabber-size:20px]', isActive && GROWN, markers?.length ? 'h-12' : 'h-6', disabled && 'opacity-50', className), style: style, children: [markers && (_jsx("div", { className: "absolute inset-x-[5px] top-0", children: markers.map((marker) => (_jsxs("div", { className: "group/mark absolute -ms-3 flex h-12 w-6 flex-col items-center justify-between select-none", style: { insetInlineStart: `${percentage(marker)}%` }, children: [_jsx("span", { className: cn('pl-px text-[12px]/[16px] font-medium text-dc-text-subtle group-first/mark:translate-x-[calc(50%-5px)] group-last/mark:translate-x-[calc(-50%+5px)]', marker === defaultMarker && 'text-dc-text'), children: formatMarker(marker) }), _jsx("span", { className: "h-6 w-0.5 rounded-[12px] bg-dc-slider-track-background" })] }, marker))) })), _jsx("div", { className: "absolute inset-x-0 bottom-[calc((24px-var(--bar-size))/2)] h-(--bar-size) overflow-hidden rounded-[4px] bg-dc-slider-track-background transition-[height,bottom] duration-100", children: _jsx("div", { className: "box-content h-full w-(--slider-value) border border-white/10 bg-dc-background-brand" }) }), _jsx("input", { type: "range", min: min, max: max, step: stops ? 'any' : step, value: current, disabled: disabled, "aria-valuetext": formatValue?.(current) ?? (stops && formatMarker(current)), className: cn('absolute bottom-0 left-[calc(5px-var(--grabber-size)/2)] m-0 h-6 w-[calc(100%-10px+var(--grabber-size))] appearance-none transition-[left,width] duration-100 bg-transparent outline-none disabled:cursor-not-allowed', THUMB), onChange: handleChange, onKeyDown: handleKeyDown, onPointerDown: () => setIsDragged(true), onPointerUp: () => setIsDragged(false), onPointerCancel: () => setIsDragged(false), onFocus: ({ currentTarget }) => setIsKeyboardFocused(!isDragged && currentTarget.matches(':focus-visible')), onBlur: () => setIsKeyboardFocused(false), ...props }), !stops && isActive && (_jsx("div", { className: "pointer-events-none absolute inset-x-[5px] bottom-[30px]", children: _jsx(TooltipBubble, { className: "absolute bottom-0 left-(--slider-value) -translate-x-1/2", children: formatValue?.(current) ?? current.toLocaleString('en-US') }) }))] }));
}
/** The browser moves its handle to the closest step too. */
function onStep(value, min, max, step) {
    const inside = Math.min(Math.max(value, min), max);
    const size = Number(step);
    if (!(size > 0))
        return inside;
    const steps = Math.min(Math.round((inside - min) / size), Math.floor(Number(((max - min) / size).toFixed(10))));
    return Number((min + steps * size).toFixed(10));
}
function closestIndex(markers, value) {
    return markers.reduce((closest, marker, index) => (Math.abs(marker - value) < Math.abs((markers[closest] ?? marker) - value) ? index : closest), 0);
}
