'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { TextInput } from '../text-input/index.js';
const FEWEST_VISIBLE = 5;
const END_BUTTON = 'dc-focus-ring m-1 flex h-10 shrink-0 cursor-pointer items-center rounded-[8px] px-2 leading-[18px] text-dc-text-strong transition-all duration-200 hover:bg-dc-background-mod-normal hover:text-dc-interactive-text-hover disabled:cursor-not-allowed disabled:opacity-50';
const ROUND_BUTTON = 'dc-focus-ring m-1 flex h-7 min-w-7 shrink-0 cursor-pointer items-center justify-center rounded-[14px] p-1.5 hover:bg-dc-background-mod-normal hover:text-dc-interactive-text-hover';
export function Paginator({ pageCount, page, defaultPage = 1, maxVisible = 9, openEnded = false, disableJump, onSelect, className, ...props }) {
    const [picked, setPicked] = useState(defaultPage);
    const current = Math.max(1, Math.min(page ?? picked, pageCount));
    if (page === undefined && picked !== current)
        setPicked(current);
    function select(next) {
        if (next === current)
            return;
        setPicked(next);
        onSelect?.(next);
    }
    if (pageCount <= 1)
        return null;
    return (_jsxs("nav", { "aria-label": "Pagination", className: cn('mx-auto mt-4 flex w-min items-center py-1 font-dc text-[16px]/[16px] font-semibold', className), ...props, children: [_jsxs("button", { type: "button", disabled: current <= 1, className: cn(END_BUTTON, 'pr-3'), onClick: () => select(current - 1), children: [_jsx(Icon, { name: "chevron-small-left", size: "1em", className: "mr-1" }), "Previous"] }), visiblePages(current, pageCount, Math.max(maxVisible, FEWEST_VISIBLE), openEnded).map((number, index) => number === null ? (disableJump ? (_jsx("span", { "aria-hidden": true, className: "mx-1 my-2 w-7 shrink-0 text-center text-[14px]/[18px] text-dc-text", children: "\u2026" }, `gap-${index}`)) : (_jsx(PaginatorGap, { pageCount: pageCount, onSelect: select }, `gap-${index}`))) : (_jsx("button", { type: "button", "aria-label": `Page ${number}`, "aria-current": number === current ? 'page' : undefined, className: cn(ROUND_BUTTON, 'text-dc-text-strong', number === current && 'bg-dc-background-brand text-white hover:bg-dc-background-brand hover:text-white'), onClick: number === current ? undefined : () => select(number), children: number }, number))), _jsxs("button", { type: "button", disabled: current >= pageCount, className: cn(END_BUTTON, 'pl-3'), onClick: () => select(current + 1), children: ["Next", _jsx(Icon, { name: "chevron-small-right", size: "1em", className: "ml-1" })] })] }));
}
const INTEGER = /^-?\d*$/;
function PaginatorGap({ pageCount, onSelect }) {
    const [isTyping, setIsTyping] = useState(false);
    const [text, setText] = useState('');
    const inputRef = useRef(null);
    useEffect(() => {
        const input = inputRef.current;
        if (!input)
            return;
        // React's own listener cannot keep the page from scrolling.
        const onWheel = (event) => {
            event.preventDefault();
            setText((typed) => stepPage(typed, event.deltaY < 0 ? 1 : -1, pageCount));
        };
        input.addEventListener('wheel', onWheel, { passive: false });
        return () => input.removeEventListener('wheel', onWheel);
    }, [isTyping, pageCount]);
    function stop() {
        setIsTyping(false);
        setText('');
    }
    if (!isTyping)
        return _jsx("button", { type: "button", "aria-label": "Go to page", className: cn(ROUND_BUTTON, 'text-[14px]/[18px] text-dc-text'), onClick: () => setIsTyping(true), children: "\u2026" });
    return (_jsx(TextInput, { ref: inputRef, autoFocus: true, role: "spinbutton", inputMode: "numeric", "aria-label": "Go to page", "aria-valuemin": 1, "aria-valuemax": pageCount, "aria-valuenow": text && Number.isInteger(Number(text)) ? Number(text) : undefined, className: "w-[50px] shrink-0 font-normal [[aria-current=page]+&]:ms-1.5 [&:has(+[aria-current=page])]:me-1.5", value: text, onChange: ({ currentTarget }) => INTEGER.test(currentTarget.value) && setText(currentTarget.value), onBlur: stop, onKeyDown: (event) => {
            if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                event.preventDefault();
                setText(stepPage(text, event.key === 'ArrowUp' ? 1 : -1, pageCount));
            }
            const page = Number(text);
            if (event.key !== 'Enter' || !Number.isInteger(page) || page < 1 || page > pageCount)
                return;
            stop();
            onSelect(page);
        } }));
}
function stepPage(text, step, pageCount) {
    return String(Math.min(Math.max((Number(text) || 0) + step, 1), pageCount));
}
/** `null` is a gap. The pages at an end and beside it make room for the gap and the page behind it. */
function visiblePages(current, count, most, openEnded) {
    const before = Math.ceil(most / 2);
    const after = Math.floor(most / 2);
    const start = current <= before ? 1 : current > count - after ? count - most + 1 : current - before + 1;
    const first = Math.max(start, 1);
    const last = Math.min(start + most - 1, count);
    const pages = Array.from({ length: last - first + 1 }, (_, index) => first + index);
    if (first > 1)
        pages.splice(0, 2, 1, null);
    if (last < count)
        pages.splice(-2, 2, null, ...(openEnded ? [] : [count]));
    return pages;
}
