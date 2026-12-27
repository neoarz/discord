'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
export function AutocompleteGifs({ children }) {
    const listRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);
    function update() {
        const list = listRef.current;
        if (!list)
            return;
        setCanScrollLeft(list.scrollLeft > 1);
        setCanScrollRight(list.scrollLeft < list.scrollWidth - list.clientWidth - 1);
    }
    useEffect(() => {
        const list = listRef.current;
        if (!list)
            return;
        const observer = new ResizeObserver(update);
        observer.observe(list);
        for (const child of list.children)
            observer.observe(child);
        function wheel(event) {
            if (!list || Math.abs(event.deltaY) <= Math.abs(event.deltaX) || list.scrollWidth <= list.clientWidth)
                return;
            event.preventDefault();
            list.scrollLeft += event.deltaY;
        }
        list.addEventListener('wheel', wheel, { passive: false });
        return () => {
            observer.disconnect();
            list.removeEventListener('wheel', wheel);
        };
    }, [children]);
    function scroll(direction) {
        const list = listRef.current;
        list?.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    return (_jsxs("div", { className: "relative", children: [_jsx(Button, { variant: "overlay-secondary", size: "sm", icon: "chevron-small-left", "aria-label": "Scroll left", tabIndex: -1, disabled: !canScrollLeft, className: cn('absolute top-1/2 left-2 z-1 -translate-y-1/2', !canScrollLeft && 'pointer-events-none disabled:opacity-0'), onClick: () => scroll(-1) }), _jsx("div", { ref: listRef, className: "-mb-1 flex overflow-x-auto px-2 [scrollbar-width:thin]", onScroll: update, children: children }), _jsx(Button, { variant: "overlay-secondary", size: "sm", icon: "chevron-small-right", "aria-label": "Scroll right", tabIndex: -1, disabled: !canScrollRight, className: cn('absolute top-1/2 right-2 z-1 -translate-y-1/2', !canScrollRight && 'pointer-events-none disabled:opacity-0'), onClick: () => scroll(1) })] }));
}
export function AutocompleteGif({ src, alt = '', selected = false, className, ...props }) {
    return (_jsx("button", { type: "button", role: "option", "aria-selected": selected, className: cn('dc-focus-ring mb-1 shrink-0 cursor-pointer rounded-[3px] p-2 -outline-offset-2 dc-hover:bg-dc-interactive-background-hover aria-selected:bg-dc-interactive-background-hover', className), ...props, children: _jsx("img", { className: "mb-[3px] h-[150px] w-auto max-w-none", src: src, alt: alt }) }));
}
