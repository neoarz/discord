'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const DOT_DELAYS = ['-480ms', '-330ms', '-180ms'];
const MOST_NAMES = 3;
const DOTS_WIDTH = 56;
export function TypingIndicator({ userNames = [], children, className }) {
    const rowRef = useRef(null);
    const fullRef = useRef(null);
    const [isTooLong, setIsTooLong] = useState(false);
    useLayoutEffect(() => {
        const [row, full] = [rowRef.current, fullRef.current];
        if (!row || !full)
            return;
        const observer = new ResizeObserver(() => setIsTooLong(full.scrollWidth + DOTS_WIDTH > row.clientWidth));
        observer.observe(row);
        observer.observe(full);
        return () => observer.disconnect();
    }, []);
    return (_jsxs("div", { className: cn('flex h-6 pl-4 text-[12px]/[16px] font-medium text-dc-text-subtle', children && 'pr-4', className), children: [_jsxs("div", { ref: rowRef, className: "relative flex min-w-0 flex-1 items-center overflow-hidden pl-2", children: [userNames.length > 0 && _jsx("span", { className: "flex w-[48.5px] shrink-0 items-center gap-0.5 text-dc-text", children: _jsx("svg", { "aria-hidden": true, width: 24.5, height: 7, fill: "currentColor", children: DOT_DELAYS.map((animationDelay, index) => (_jsx("circle", { cx: 3.5 + index * 8.75, cy: 3.5, r: 3.5, className: "origin-center animate-[dc-typing-dot_1.2s_linear_infinite] [transform-box:fill-box]", style: { animationDelay } }, animationDelay))) }) }), _jsx("span", { "aria-live": "polite", "aria-atomic": "true", className: "truncate", children: userNames.length > 0 && isTooLong && userNames.length <= MOST_NAMES ? _jsxs(_Fragment, { children: [_jsx("strong", { className: "font-semibold text-dc-text", children: "Multiple people" }), " are typing..."] }) : _jsx(TypingIndicatorText, { userNames: userNames }) }), _jsx("span", { ref: fullRef, "aria-hidden": true, className: "invisible absolute whitespace-nowrap", children: _jsx(TypingIndicatorText, { userNames: userNames }) })] }), children] }));
}
export function TypingIndicatorSlowmode({ interval, remaining, immune, emphasized }) {
    return (_jsx(Tooltip, { label: `Slowmode is enabled. Members can send one message every ${interval}.`, children: _jsxs("span", { tabIndex: 0, className: cn('dc-focus-ring ml-auto flex shrink-0 items-center gap-1 rounded-[4px] py-[3px] pl-2 whitespace-nowrap tabular-nums transition-colors duration-200', emphasized ? 'text-dc-text-feedback-critical' : 'text-dc-text-muted'), children: [_jsx(Icon, { name: "timer", size: 12, className: "ml-1 shrink-0" }), immune ? 'Slowmode Immune' : (remaining ?? 'Slowmode is enabled.')] }) }));
}
export function TypingIndicatorText({ userNames }) {
    if (userNames.length === 0)
        return null;
    if (userNames.length > MOST_NAMES)
        return _jsxs(_Fragment, { children: [_jsx("strong", { className: "font-semibold text-dc-text", children: "Several people" }), " are typing..."] });
    return (_jsxs(_Fragment, { children: [userNames.map((name, index) => (_jsxs("span", { children: [index > 0 && separator(index, userNames.length), _jsx("strong", { className: "font-semibold text-dc-text", children: name })] }, name))), userNames.length === 1 ? ' is typing...' : ' are typing...'] }));
}
function separator(index, count) {
    if (index < count - 1)
        return ', ';
    return count > 2 ? ', and ' : ' and ';
}
