'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
/** Covers a picture, an embed or a file until it is clicked. For a word inside a text, write `||word||` in Markdown. */
export function Spoiler({ type = 'spoiler', grouped, defaultRevealed = false, hovered, onRevealedChange, className, children }) {
    const [isRevealed, setIsRevealed] = useState(defaultRevealed);
    const isSensitive = type !== 'spoiler';
    function setRevealed(event, revealed) {
        event.preventDefault();
        event.stopPropagation();
        setIsRevealed(revealed);
        onRevealedChange?.(revealed);
    }
    return (_jsxs("div", { "aria-label": isSensitive && !isRevealed ? type === 'sensitive' ? 'Content Warning: This may contain sensitive content' : 'May contain sensitive content' : undefined, "aria-expanded": isSensitive ? isRevealed : undefined, role: isSensitive ? isRevealed ? 'presentation' : 'button' : undefined, tabIndex: isSensitive && !isRevealed ? 0 : undefined, "data-discord-hovered": hovered || undefined, className: cn('group/spoiler relative w-fit max-w-full min-w-0 rounded-[8px]', !isRevealed && 'overflow-hidden bg-dc-spoiler-hidden-background shadow-[.5px_.5px_1px_1px_#00000014]', !isRevealed && !isSensitive && 'dc-hover:bg-dc-spoiler-hidden-background-hover [&_article]:border-dc-spoiler-hidden-background [&_article]:bg-dc-spoiler-hidden-background dc-hover:[&_article]:border-dc-spoiler-hidden-background-hover dc-hover:[&_article]:bg-dc-spoiler-hidden-background-hover', !isRevealed && '[&_article]:border-l-0', isSensitive && !grouped && 'flex min-h-[212px] min-w-[146px] items-center justify-center', className), children: [_jsx("div", { inert: !isRevealed, className: cn('max-w-full min-w-0 transition-[filter] duration-100', !isRevealed && (isSensitive ? 'blur-[500px] brightness-0' : 'blur-[44px]')), children: children }), isSensitive ? (_jsxs(_Fragment, { children: [!isRevealed && type === 'sensitive' && (_jsxs("span", { className: "absolute top-1/2 left-1/2 z-1 flex w-full -translate-1/2 flex-col items-center px-3 py-2 text-center select-none", children: [_jsx(Icon, { name: "image-warning", size: 32, className: "text-white" }), !grouped && _jsx("span", { className: "mt-1 text-[14px]/[18px] text-white", children: "May contain sensitive content" })] })), type === 'sensitive' && (_jsx("span", { className: "absolute right-1 bottom-1 z-1", children: _jsx(Button, { variant: "overlay-secondary", size: "sm", icon: isRevealed ? 'eye' : 'eye-slash', label: "Reveal sensitive content", "aria-pressed": isRevealed, onClick: (event) => setRevealed(event, !isRevealed) }) }))] })) : (!isRevealed && (_jsx("button", { type: "button", "aria-label": "Spoiler", "aria-expanded": false, className: "dc-focus-ring absolute inset-0 z-1 flex cursor-pointer items-center justify-center rounded-[8px]", onClick: (event) => setRevealed(event, true), children: _jsx("span", { className: "rounded-[20px] bg-black/60 px-3 py-2 text-[15px]/[15px] font-semibold tracking-[.5px] text-[#e3e3e6] uppercase group-dc-hover/spoiler:bg-black/88 group-dc-hover/spoiler:text-white group-has-[article]/spoiler:ml-1", children: "Spoiler" }) })))] }));
}
