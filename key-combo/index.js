'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
const MAC_SYMBOLS = {
    ctrl: '\u2303', cmd: '\u2318', mod: '\u2318', alt: '\u2325', shift: '\u21e7', enter: '\u23ce', return: '\u23ce', backspace: '\u232b',
    up: '\u25b2', down: '\u25bc', left: '\u25c0', right: '\u25b6',
};
const WINDOWS_NAMES = { mod: 'ctrl', escape: 'esc', return: 'enter', pageup: 'page up', pagedown: 'page down', plus: '+' };
const ANY_CHARACTER = 'any-character';
const ARROW_ROTATIONS = { up: 'rotate-180', down: '', left: 'rotate-90', right: '-rotate-90' };
function hasPatch(key) {
    return Object.hasOwn(MAC_SYMBOLS, key) || key === 'escape' || key === 'esc';
}
const ARROW_POINTS = '4.16666667 0 4.16666672 6.66666667 1.25 3.75 0.05 5 5 10 10 5 8.75 3.75 5.83333338 6.66666667 5.83333333 0';
export function KeyCombo({ shortcut, platform = 'mac', muted, className, ...props }) {
    return (_jsx("span", { className: cn('flex h-[23px] font-dc text-[12px]/[12px] font-semibold uppercase', className), ...props, children: shortcut.split('+').map((key) => {
            const symbol = platform === 'mac' ? MAC_SYMBOLS[key] : undefined;
            const rotation = ARROW_ROTATIONS[key];
            return (_jsx("kbd", { className: cn('relative block h-[23px] min-w-3.5 cursor-default rounded-[4px] border border-dc-border-subtle bg-dc-background-mod-muted px-1.5 pt-[3px] pb-1 text-center font-[inherit] text-dc-interactive-text-active shadow-[inset_0_-4px_0_var(--dc-background-mod-muted)] not-last:me-[3px]', 'active:h-[21px] active:translate-y-0.5 active:border-dc-border-strong active:pb-0.5 active:text-dc-interactive-text active:shadow-[inset_0_-2px_0_var(--dc-background-mod-subtle)]', muted && 'bg-dc-background-mod-subtle text-dc-text-subtle active:text-dc-text-subtle'), children: _jsxs("span", { className: cn(symbol && 'font-[system-ui]', muted && hasPatch(key) && 'bg-dc-background-mod-subtle'), children: [symbol, !symbol && rotation !== undefined && _jsx("svg", { className: cn('inline', rotation), width: 10, height: 10, viewBox: "0 0 10 10", fill: "currentColor", "aria-label": key, children: _jsx("polygon", { points: ARROW_POINTS }) }), !symbol && rotation === undefined && (key === ANY_CHARACTER ? 'Any Key' : (WINDOWS_NAMES[key] ?? key))] }) }, key));
        }) }));
}
