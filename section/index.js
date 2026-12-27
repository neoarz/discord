'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { AppSelectError } from '../app-select/index.js';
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
export function Section({ children, accessory, leading, webhook, error, className }) {
    const sectionRef = useRef(null);
    const textRef = useRef(null);
    const accessoryRef = useRef(null);
    const [limited, setLimited] = useState(false);
    const [isPicture, setIsPicture] = useState(false);
    const [isShort, setIsShort] = useState(false);
    const [width, setWidth] = useState();
    useLayoutEffect(() => {
        const section = sectionRef.current;
        const text = textRef.current;
        const button = accessoryRef.current;
        if (!section || !text || !button)
            return;
        const root = section.closest('[data-discord-app-components]')?.parentElement ?? section.parentElement;
        if (!root)
            return;
        setIsPicture(button.querySelector('[data-discord-thumbnail]') !== null);
        const measure = () => {
            const style = getComputedStyle(root);
            const available = root.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
            const container = section.closest('[data-discord-container]');
            const edges = container ? 34 : 0;
            setLimited(section.offsetWidth + edges >= Math.round(available));
            setIsShort(text.offsetHeight <= button.offsetHeight);
            // Keep the intrinsic width even after the button has been capped.
            button.style.maxWidth = 'none';
            const natural = drawnWidth(button);
            button.style.maxWidth = '';
            setWidth(textWidth(text) + SPACING + natural);
        };
        const observer = new ResizeObserver(measure);
        observer.observe(root);
        observer.observe(section);
        observer.observe(text);
        observer.observe(button);
        document.fonts.addEventListener('loadingdone', measure);
        return () => {
            observer.disconnect();
            document.fonts.removeEventListener('loadingdone', measure);
        };
    }, [accessory, children]);
    const isRow = isShort && !isPicture;
    const content = (_jsxs("div", { className: isRow ? 'flex flex-row-reverse items-center gap-3' : 'flow-root', children: [accessory && _jsx("div", { ref: accessoryRef, "data-discord-app-controls": true, className: cn('flex min-w-0 items-start', limited && 'max-w-[calc(50%-12px)]', !isRow && ['float-right ml-3', !isShort && 'mb-1']), children: accessory }), _jsx("div", { ref: textRef, className: cn(isRow && 'min-w-0 flex-1'), children: [children].flat().map((text, index) => (_jsxs(Fragment, { children: [index > 0 && _jsx("div", { className: "h-1" }), _jsx(TextDisplay, { webhook: webhook, children: text })] }, index))) })] }));
    return (_jsxs("div", { ref: sectionRef, "data-discord-section": true, className: cn('dc-app-component min-w-0 max-w-[min(600px,100%)]', leading && 'flex gap-3', className), children: [leading, _jsxs("div", { className: cn('flex min-w-0 flex-col', leading && 'flex-1'), children: [_jsx("div", { className: "max-w-full", style: { width: accessory ? width : undefined } }), content, error && _jsx(AppSelectError, { className: "mt-2 mb-0", children: error })] })] }));
}
