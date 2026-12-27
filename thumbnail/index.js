'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { AttachmentAltButton, AttachmentImageError } from '../attachment/index.js';
import { Icon } from '../icon/index.js';
import { Spoiler } from '../spoiler/index.js';
import { Tooltip } from '../tooltip/index.js';
const SIZES = { sm: 'size-10', md: 'size-[60px]', lg: 'size-[85px]' };
const RESPONSIVE = { 'auto-md': ['sm', 'md'], 'auto-lg': ['md', 'lg'] };
/** A thumbnail is large in a wider message, if this much is left beside the edges of a Container and a leading Thumbnail. */
const NARROW_MESSAGE = 480;
const LEAST_ROOM = 440;
const CONTAINER_EDGES = 34;
const LEADING_GAP = 12;
export function Thumbnail({ src, description = '', showAlt, size = 'auto-lg', spoiler, className, onOpen }) {
    const ref = useRef(null);
    const [isWide, setIsWide] = useState(false);
    const [failed, setFailed] = useState();
    useLayoutEffect(() => {
        if (size !== 'auto-md' && size !== 'auto-lg')
            return;
        const thumbnail = ref.current;
        const container = thumbnail?.closest('[data-discord-container]');
        const section = thumbnail?.closest('[data-discord-section]');
        const message = thumbnail?.closest('[data-discord-app-components]')?.parentElement ?? (container ?? section ?? thumbnail)?.parentElement;
        if (!message)
            return;
        const leading = section?.querySelector(':scope > [data-discord-thumbnail]');
        const measure = () => {
            const style = getComputedStyle(message);
            const width = message.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
            const besideLeading = leading && leading !== thumbnail ? leading.offsetWidth + LEADING_GAP : 0;
            const room = width - (container ? CONTAINER_EDGES : 0) - besideLeading;
            setIsWide(width > NARROW_MESSAGE && room >= LEAST_ROOM);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(message);
        if (leading)
            observer.observe(leading);
        return () => observer.disconnect();
    });
    const box = SIZES[size === 'auto-md' || size === 'auto-lg' ? RESPONSIVE[size][isWide ? 1 : 0] : size];
    const picture = !src ? (_jsx(ThumbnailNotFound, { className: cn('rounded-[8px]', box) })) : failed === src ? (_jsx(AttachmentImageError, { className: "size-full! text-center", alt: description || 'Image' })) : (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", "aria-label": description || 'Image', className: cn('dc-focus-ring block cursor-zoom-in rounded-[8px]', box), onClick: onOpen, children: _jsx("img", { className: "block size-full rounded-[8px] object-cover", src: src, alt: description, onError: () => setFailed(src) }) }), showAlt && description && _jsx(AttachmentAltButton, { size: "sm", children: description })] }));
    return _jsx("span", { ref: ref, "data-discord-thumbnail": "", className: cn('relative block shrink-0', box, className), children: spoiler ? _jsx(Spoiler, { children: picture }) : picture });
}
export function ThumbnailNotFound({ className }) {
    return (_jsx(Tooltip, { label: "Image not found", side: "bottom", children: _jsx("span", { className: cn('flex items-center justify-center bg-black/4 text-dc-background-mod-strong', className), children: _jsx(Icon, { name: "image-not-found", size: 32 }) }) }));
}
