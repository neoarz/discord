'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
export function Carousel({ slides, selected, defaultSelected = 0, controls = 'under', onSelect, className, ...props }) {
    const [picked, setPicked] = useState(defaultSelected);
    const current = selected ?? picked;
    const isOver = controls === 'over';
    const color = isOver ? 'text-white' : 'text-white dc-light:text-dc-primary-500';
    function select(index) {
        const next = (index + slides.length) % slides.length;
        setPicked(next);
        onSelect?.(next);
    }
    function handleKeyDown(event) {
        if (event.key === 'ArrowLeft')
            select(current - 1);
        else if (event.key === 'ArrowRight')
            select(current + 1);
        else
            return;
        event.preventDefault();
    }
    return (_jsxs("section", { "aria-roledescription": "carousel", className: cn('relative min-w-0', className), onKeyDown: handleKeyDown, ...props, children: [_jsx("div", { className: "aspect-video overflow-hidden", children: _jsx("div", { className: "flex h-full transition-transform duration-300 ease-out", style: { transform: `translateX(-${current * 100}%)` }, children: slides.map((slide, index) => _jsx("div", { inert: index !== current, className: "w-full shrink-0", children: slide }, index)) }) }), slides.length > 1 && (_jsxs("div", { "data-discord-theme": isOver ? 'dark' : undefined, className: cn('pointer-events-none flex h-16 items-center justify-between', color, isOver && 'absolute inset-x-0 bottom-0'), children: [_jsx(Button, { size: "md", icon: "arrow-small-left", "aria-label": "Previous", className: "pointer-events-auto mx-3", onClick: () => select(current - 1) }), _jsx("div", { className: "flex gap-2", children: slides.map((_, index) => (_jsx("button", { type: "button", "aria-label": `Slide ${index + 1}`, "aria-current": index === current, className: cn('dc-focus-ring pointer-events-auto size-2 cursor-pointer rounded-[4px] bg-current', index !== current && 'opacity-60 hover:opacity-80'), onClick: () => select(index) }, index))) }), _jsx(Button, { size: "md", icon: "arrow-small-right", "aria-label": "Next", className: "pointer-events-auto mx-3", onClick: () => select(current + 1) })] }))] }));
}
