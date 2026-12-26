'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { TextDisplay } from '../text-display/index.js';
const SPACING = 12;
/** Unlike `getBoundingClientRect`, it stays the same when a parent is scaled. */
function drawnWidth(element) {
    return Math.ceil(Number.parseFloat(getComputedStyle(element).width));
}
/** The width of a text that never wraps. A float beside it is not part of what CSS measures. */
function textWidth(text) {
    const { flex, width } = text.style;
    Object.assign(text.style, { flex: 'none', width: 'max-content' });
    const widest = drawnWidth(text);
    Object.assign(text.style, { flex, width });
    return widest;
}
export function Section({ children, accessory, leading, className }) {
    const textRef = useRef(null);
    const accessoryRef = useRef(null);
    const [isPicture, setIsPicture] = useState(false);
    const [isShort, setIsShort] = useState(false);
    const [width, setWidth] = useState();
    useLayoutEffect(() => {
        const text = textRef.current;
        const button = accessoryRef.current;
        if (!text || !button) {
            setWidth(undefined);
            return;
        }
        setIsPicture(button.querySelector('[data-discord-thumbnail]') !== null);
        const observer = new ResizeObserver(() => {
            setIsShort(text.offsetHeight <= button.offsetHeight);
            setWidth(textWidth(text) + SPACING + drawnWidth(button));
        });
        observer.observe(text);
        observer.observe(button);
        return () => observer.disconnect();
    }, [accessory]);
    const isRow = isShort && !isPicture;
    const content = (_jsxs("div", { className: isRow ? 'flex flex-row-reverse items-center gap-3' : 'flow-root', children: [accessory && _jsx("div", { ref: accessoryRef, "data-discord-app-controls": true, className: cn('min-w-0', !isRow && ['float-right ml-3', !isShort && 'mb-1']), children: accessory }), _jsx("div", { ref: textRef, className: cn(isRow && 'min-w-0 flex-1'), children: [children].flat().map((text, index) => (_jsxs(Fragment, { children: [index > 0 && _jsx("div", { className: "h-1" }), _jsx(TextDisplay, { children: text })] }, index))) })] }));
    return (_jsxs("div", { "data-discord-section": true, className: cn('max-w-[600px]', leading && 'flex gap-3', className), children: [leading, _jsxs("div", { className: cn('min-w-0', leading && 'flex-1'), children: [_jsx("div", { className: "max-w-full", style: { width } }), content] })] }));
}
