'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { AttachmentAltButton, AttachmentImageError } from '../attachment/index.js';
import { Spoiler } from '../spoiler/index.js';
import { ThumbnailNotFound } from '../thumbnail/index.js';
import { VideoPlayer } from '../video-player/index.js';
const ROWS = {
    single: 'inline-block w-fit max-w-full overflow-hidden rounded-[8px]',
    wide: 'max-h-[280px] *:max-h-[280px]',
    pair: 'grid-cols-2 max-h-[280px] *:max-h-[280px]',
    trio: 'grid-cols-[2fr_1fr] grid-rows-2 max-h-[350px] *:first:row-span-2',
    quad: 'grid-cols-2 grid-rows-2 max-h-[350px] *:max-h-[173px]',
    squares: 'grid-cols-3',
};
function videoClass(layout, index) {
    return cn('rounded-[2px]', layout !== 'single' && 'size-full! min-h-0 max-h-[inherit] [&>img]:object-cover', layout === 'trio' && (index === 0 ? 'aspect-[397/350]!' : 'aspect-auto!'), layout === 'quad' && 'aspect-[298/173]!', (layout === 'pair' || layout === 'squares') && 'aspect-square!');
}
/** More than four images: what does not fill a row of three comes first. */
function galleryRows(images) {
    const layout = ['single', 'pair', 'trio', 'quad'][images.length - 1];
    if (layout)
        return [{ layout, images }];
    const rest = images.length % 3;
    const rows = { layout: 'squares', images: images.slice(rest) };
    if (rest === 0)
        return [rows];
    return [{ layout: rest === 1 ? 'wide' : 'pair', images: images.slice(0, rest) }, rows];
}
export function MediaGallery({ images, showAlt, onOpen, className }) {
    if (images.length === 0)
        return null;
    const single = images.length === 1;
    return (_jsx("div", { className: cn('dc-app-component max-w-[min(600px,100%)] overflow-hidden rounded-[8px]', single ? 'w-fit leading-none' : 'grid w-[600px] gap-1', className), children: galleryRows(images.map((image, index) => ({ ...(typeof image === 'string' ? { src: image } : image), index }))).map(({ layout, images: row }, rowIndex) => (_jsx("div", { className: cn('grid min-w-0 gap-1', ROWS[layout]), children: row.map((image) => {
                const { index, src, description, spoiler, durationSeconds } = image;
                const key = `${index}:${src}`;
                const item = durationSeconds === undefined ? (_jsx(GalleryPicture, { image: image, layout: layout, showAlt: showAlt, onOpen: () => onOpen?.(index) }, key)) : (_jsx(VideoPlayer, { poster: src, durationSeconds: durationSeconds, className: videoClass(layout, index), children: showAlt && description && (_jsx("span", { className: "opacity-0 group-dc-hover/video:opacity-100 focus-within:opacity-100 [&_button]:top-1 [&_button]:bottom-auto", children: _jsx(AttachmentAltButton, { children: description }) })) }, key));
                return spoiler ? _jsx(Spoiler, { className: "min-h-0 w-full rounded-[2px] [&>div]:size-full [&>div]:max-h-[inherit]", children: item }, key) : item;
            }) }, rowIndex))) }));
}
// Discord shapes each cell from the image size clamped to the limits of a 600px gallery.
function pictureRatio(layout, index, width, height) {
    if (layout === 'squares')
        return 1;
    if (layout === 'single' || (layout === 'trio' && index > 0))
        return undefined;
    if (layout === 'wide')
        return Math.min(600, width) / Math.min(350, height);
    const maxWidth = layout === 'trio' ? 397 : 298;
    const maxHeight = layout === 'trio' ? 350 : layout === 'quad' ? 173 : 298;
    return Math.min(width, maxWidth) / Math.min(height, maxHeight);
}
function GalleryPicture({ image: { src, index, description }, layout, showAlt, onOpen }) {
    const [failed, setFailed] = useState(false);
    const [size, setSize] = useState({ width: Infinity, height: Infinity });
    const ratio = pictureRatio(layout, index, size.width, size.height);
    const single = layout === 'single';
    const alt = description || 'Image';
    const box = cn('relative block min-h-0 min-w-0 overflow-hidden rounded-[3px]', single ? 'w-fit max-w-full' : 'h-full w-full max-h-[inherit]');
    return (_jsx("span", { className: box, style: { aspectRatio: ratio }, children: !src ? _jsx(ThumbnailNotFound, { className: single ? 'size-[350px]' : 'size-full' }) : failed ? (_jsx(AttachmentImageError, { alt: alt, className: single ? undefined : 'absolute inset-0 size-full!' })) : (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", "aria-label": alt, onClick: onOpen, className: cn('dc-focus-ring block cursor-zoom-in', !single && 'absolute inset-0 size-full'), children: _jsx("img", { src: src, alt: description ?? '', className: cn('block object-cover', single ? 'max-h-[350px] max-w-full' : 'size-full', layout === 'quad' && 'object-top'), onLoad: ({ currentTarget }) => setSize({ width: currentTarget.naturalWidth, height: currentTarget.naturalHeight }), onError: () => setFailed(true) }) }), showAlt && description && _jsx(AttachmentAltButton, { children: description })] })) }));
}
