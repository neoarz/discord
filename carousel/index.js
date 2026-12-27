'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
// Sampled from the slide spring with Origami tension 40 and friction 7.
const SLIDE = { duration: 800, easing: 'linear(0,.03967 2.5%,.13622 5%,.26225 7.5%,.39796 10%,.52987 12.5%,.64957 15%,.75258 17.5%,.8372 20%,.90374 22.5%,.95371 25%,1.01303,1.03454,1.03526,1.02718,1.01737,1.00917,1.00359,1.00043,.99901,.99866,.99883,.99918,.99952,.99978,1)' };
export function Carousel({ slides, selected, defaultSelected = 0, controls = 'under', onSelect, className, ...props }) {
    const [picked, setPicked] = useState(defaultSelected);
    const index = selected ?? picked;
    const current = index >= 0 && index < slides.length ? index : 0;
    if (selected === undefined && current !== picked)
        setPicked(current);
    const [view, setView] = useState({ current, previous: -1 });
    if (view.current !== current)
        setView({ current, previous: view.current });
    const hasPrevious = view.previous >= 0 && view.previous < slides.length;
    const animator = useRef(null);
    const request = useRef(undefined);
    useLayoutEffect(() => {
        if (view.previous < 0)
            return;
        const [outgoing, incoming] = animator.current?.children ?? [];
        const direction = request.current?.index === current ? request.current.direction : Math.sign(current - view.previous);
        request.current = undefined;
        const finish = () => setView({ current, previous: -1 });
        if (!hasPrevious || !outgoing || !incoming || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            finish();
            return;
        }
        const leave = outgoing.animate({ translate: ['0', `${-direction * 100}%`] }, { ...SLIDE, fill: 'forwards' });
        const enter = incoming.animate({ translate: [`${direction * 100}%`, '0'] }, SLIDE);
        enter.onfinish = finish;
        return () => {
            leave.cancel();
            enter.cancel();
        };
    }, [current, view, hasPrevious]);
    const isOver = controls === 'over';
    const color = isOver ? 'text-white' : 'text-white dc-light:text-dc-primary-500';
    function select(index) {
        if (slides.length < 2)
            return;
        const next = (index + slides.length) % slides.length;
        request.current = { index: next, direction: Math.sign(index - current) };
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
    return (_jsxs("section", { "aria-roledescription": "carousel", className: cn('relative min-w-0', className), onKeyDown: handleKeyDown, ...props, children: [_jsxs("div", { ref: animator, className: "relative aspect-video overflow-hidden", children: [hasPrevious && _jsx("div", { inert: true, className: "absolute inset-0", children: slides[view.previous] }, view.previous), slides.length > 0 && _jsx("div", { className: "absolute inset-0", children: slides[current] }, current)] }), slides.length > 1 && (_jsxs("div", { "data-discord-theme": isOver ? 'dark' : undefined, className: cn('pointer-events-none flex h-16 items-center justify-between', color, isOver && 'absolute inset-x-0 bottom-0'), children: [_jsx(Button, { size: "md", icon: "arrow-small-left", "aria-label": "Previous", className: "pointer-events-auto mx-3", onClick: () => select(current - 1) }), _jsx("div", { className: "flex gap-2", children: slides.map((_, index) => (_jsx("button", { type: "button", "aria-label": `Slide ${index + 1}`, "aria-current": index === current, className: cn('dc-focus-ring pointer-events-auto size-2 cursor-pointer rounded-[4px] bg-current', index !== current && 'opacity-60 hover:opacity-80'), onClick: () => select(index) }, index))) }), _jsx(Button, { size: "md", icon: "arrow-small-right", "aria-label": "Next", className: "pointer-events-auto mx-3", onClick: () => select(current + 1) })] }))] }));
}
