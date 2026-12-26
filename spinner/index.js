'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useSyncExternalStore } from 'react';
import { cn } from '../utils.js';
const CUBE = 'absolute top-0 left-0 size-2.5 animate-[dc-spinner-cubes_1.8s_ease-in-out_infinite] bg-dc-brand-400';
const DOT = 'absolute size-3/5 animate-[dc-spinner-bounce_2s_ease-in-out_infinite] rounded-full bg-dc-background-brand';
const ELLIPSIS = 'mr-0.5 size-1.5 animate-[dc-spinner-ellipsis_1.4s_ease-in-out_infinite] rounded-[3px] bg-current opacity-30';
const LOW_MOTION_DOT = 'mr-0.5 size-1.5 animate-[dc-spinner-low-motion_1.4s_ease-in-out_infinite] rounded-[3px] bg-dc-interactive-text opacity-30';
const PATH = 'animate-[dc-spinner-dash_2s_ease-in-out_infinite] [stroke-dasharray:1,200]';
function Circle({ children }) {
    return (_jsx("span", { className: "relative inline-flex size-8 rotate-280", children: _jsxs("svg", { className: "size-full animate-[spin_2s_linear_infinite]", viewBox: "25 25 50 50", fill: "none", strokeWidth: 6, strokeLinecap: "round", strokeMiterlimit: 10, "aria-hidden": true, children: [children, _jsx("circle", { className: cn(PATH, 'stroke-dc-background-brand'), cx: 50, cy: 50, r: 20 })] }) }));
}
function LowMotion({ className }) {
    return (_jsxs("span", { className: cn('inline-flex size-8 items-center justify-center contain-paint', className), children: [_jsx("span", { className: LOW_MOTION_DOT }), _jsx("span", { className: cn(LOW_MOTION_DOT, '[animation-delay:0.2s]') }), _jsx("span", { className: cn(LOW_MOTION_DOT, '[animation-delay:0.4s]') })] }));
}
const DRAWINGS = {
    'wandering-cubes': (_jsxs(_Fragment, { children: [_jsxs("span", { className: "relative inline-flex size-8 contain-paint motion-reduce:hidden", children: [_jsx("span", { className: CUBE }), _jsx("span", { className: cn(CUBE, '[animation-delay:-0.9s]') })] }), _jsx(LowMotion, { className: "not-motion-reduce:hidden" })] })),
    'chasing-dots': (_jsxs(_Fragment, { children: [_jsxs("span", { className: "relative inline-flex size-8 animate-[spin_2s_linear_infinite] items-center justify-center contain-paint motion-reduce:hidden", children: [_jsx("span", { className: cn(DOT, 'top-0') }), _jsx("span", { className: cn(DOT, 'bottom-0 [animation-delay:-1s]') })] }), _jsx(LowMotion, { className: "not-motion-reduce:hidden" })] })),
    'pulsing-ellipsis': (_jsxs("span", { className: "relative flex w-7 items-center justify-center contain-paint", children: [_jsx("span", { className: ELLIPSIS }), _jsx("span", { className: cn(ELLIPSIS, '[animation-delay:0.2s]') }), _jsx("span", { className: cn(ELLIPSIS, '[animation-delay:0.4s]') })] })),
    'spinning-circle': (_jsxs(Circle, { children: [_jsx("circle", { className: cn(PATH, 'stroke-dc-text-brand [animation-delay:0.23s] dc-light:opacity-30'), cx: 50, cy: 50, r: 20 }), _jsx("circle", { className: cn(PATH, 'stroke-dc-text-brand opacity-60 [animation-delay:0.15s]'), cx: 50, cy: 50, r: 20 })] })),
    'spinning-circle-simple': _jsx(Circle, {}),
    'low-motion': _jsx(LowMotion, {}),
};
function subscribeToFocus(update) {
    window.addEventListener('focus', update);
    window.addEventListener('blur', update);
    return () => {
        window.removeEventListener('focus', update);
        window.removeEventListener('blur', update);
    };
}
export function Spinner({ type = 'wandering-cubes', className, ...props }) {
    const focused = useSyncExternalStore(subscribeToFocus, () => document.hasFocus(), () => true);
    return (_jsx("span", { role: "img", "aria-label": "Loading", className: cn('flex items-center justify-center text-dc-primary-100', !focused && '**:animate-none', className), ...props, children: DRAWINGS[type] }));
}
