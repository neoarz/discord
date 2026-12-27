'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { EmojiPopoutPanel } from '../emoji-popout/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
export function Sticker({ name, src, size = 160, className, onClick }) {
    return (_jsx(Tooltip, { delay: 300, label: _jsx(StickerLabel, { name: name }), children: _jsx("button", { type: "button", "aria-label": `Sticker, ${name}`, className: cn('dc-focus-ring relative block cursor-pointer rounded-[4px]', className), style: { width: size, height: size }, onClick: onClick, children: _jsx(StickerAsset, { src: src, size: size }, src) }) }));
}
function StickerAsset({ src, size }) {
    const [state, setState] = useState('shown');
    return (_jsxs(_Fragment, { children: [state === 'failed' ? (_jsxs("span", { className: "flex size-full flex-col items-center justify-center bg-dc-interactive-background-active text-[14px]/[18px] text-dc-text mask-(image:--dc-image-sticker-mask) mask-size-[100%_100%]", children: [_jsx(Icon, { name: "sticker-sad", size: 20 }), size > 32 && _jsx("span", { className: "mt-1", children: "Uh Oh!" })] })) : (_jsx("img", { ref: (image) => { if (image && !image.complete)
                    setState('loading'); }, className: "size-full object-contain", src: src, alt: "", onLoad: () => setState('shown'), onError: () => setState('failed') })), state === 'loading' && _jsx("span", { className: "absolute inset-0 bg-dc-interactive-background-active mask-(image:--dc-image-sticker-mask) mask-size-[100%_100%]" })] }));
}
function StickerLabel({ name }) {
    return (_jsxs("span", { className: "flex flex-col items-center", children: [_jsxs("span", { className: "inline-flex gap-1 font-semibold", children: [_jsx(Icon, { name: "sticker-small", size: 16, className: "mr-0.5" }), name] }), _jsx("span", { className: "font-normal text-dc-text-muted", children: "Click to learn more" })] }));
}
/** What opens when you click a sticker of one of Discord's own packs. For a server's sticker, use `EmojiPopout`. */
export function StickerPackPopout({ name, packName, images, unavailable, onViewMore }) {
    return (_jsxs(EmojiPopoutPanel, { label: name, className: "flex box-content flex-col p-4", children: [_jsx("strong", { className: "text-[16px]/[20px] font-semibold text-dc-text-strong", children: name }), _jsxs("span", { className: "text-[14px]/[18px]", children: ["This is a ", _jsx("strong", { className: "font-semibold", children: packName }), " sticker.", unavailable && ' They are no longer available.'] }), _jsx("ul", { className: "my-2 flex justify-between", children: images.slice(0, 3).map((src) => _jsx("li", { className: "relative size-20", children: _jsx(StickerAsset, { src: src, size: 80 }) }, src)) }), !unavailable && _jsx(Button, { variant: "secondary", size: "sm", onClick: onViewMore, children: "View More Stickers" })] }));
}
