'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { AttachmentAltButton, AttachmentImageError } from '../attachment/index.js';
import { Icon } from '../icon/index.js';
import { Markdown } from '../markdown/index.js';
import { MediaGallery } from '../media-gallery/index.js';
export { EmbedStore } from './embed-store.js';
const COLUMNS = 12;
const FIELDS_PER_ROW = 3;
/** Places fields on a 12 column grid: neighboring inline fields share a row of up to three. */
function fieldColumns(fields) {
    const rows = [];
    for (const field of fields) {
        const row = rows.at(-1);
        if (field.inline && row?.[0]?.inline && row.length < FIELDS_PER_ROW)
            row.push(field);
        else
            rows.push([field]);
    }
    return rows.flatMap((row) => {
        const span = COLUMNS / row.length;
        return row.map((_, index) => `${index * span + 1} / ${(index + 1) * span + 1}`);
    });
}
export function Embed({ color, provider, author, title, url, description, fields = [], showAlt, thumbnail, image: givenImage, images = [], player, video, plain = Boolean(provider || video || player), footer, timestamp, onImageClick, onRemove, className }) {
    const { src: image, description: imageDescription = '' } = toImage(givenImage);
    const { src: thumbnailSrc, description: thumbnailDescription = '' } = toImage(thumbnail);
    const ImageTarget = onImageClick ? 'button' : 'div';
    const isGallery = images.length > 0 && !player && !video;
    const columns = fieldColumns(fields);
    const [media, setMedia] = useState();
    const current = media?.src === image ? media : undefined;
    const maxWidth = !isGallery && current && (video || player || current.width >= 300) ? current.width + 32 : undefined;
    const card = (_jsxs("article", { className: cn('grid w-fit max-w-[521px] overflow-hidden wrap-break-word [unicode-bidi:plaintext] rounded-[4px] border border-l-4 border-dc-border-subtle border-l-dc-border-normal bg-dc-embed-background pt-0.5 pr-4 pb-4 pl-3 text-[14px]/[18px]', '[&_blockquote]:max-w-full [&_pre]:max-w-full [&_code]:box-decoration-clone [&_.dc-emoji]:size-[18px] [&_:is(h1,h2,h3)_.dc-emoji]:size-[1.375em] *:mt-2 *:min-w-0', '*:[unicode-bidi:plaintext] *:text-start [&_a]:[unicode-bidi:plaintext] [&_a]:text-start [&_div>span]:[unicode-bidi:plaintext] [&_div>span]:text-start', isGallery && 'w-full max-w-[520px]', thumbnail && 'grid-cols-[minmax(0,1fr)_min-content] *:col-start-1', !onRemove && className), style: { borderLeftColor: color && !/^#(?:fff|ffffff)$/i.test(color) ? color : undefined, maxWidth }, children: [provider && (_jsx("div", { className: "text-[12px]/[16px] font-(--dc-weight-body) dc-light:font-medium", children: provider.url ? _jsx("a", { className: "dc-focus-ring rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover hover:underline", href: provider.url, children: provider.name }) : provider.name })), author && (_jsxs("div", { className: "flex items-center font-semibold text-dc-text-strong dc-light:font-medium", children: [author.iconUrl && _jsx("img", { className: "mr-2 size-6 shrink-0 rounded-full object-contain", src: author.iconUrl, alt: "" }), _jsx("span", { className: "min-w-0 flex-1 leading-[22px]", children: author.url ? _jsx("a", { className: "dc-focus-ring rounded-[4px] hover:underline", href: author.url, children: author.name }) : author.name })] })), title && _jsx(EmbedTitle, { url: url, plain: plain, children: title }), description && (plain ? _jsx("div", { className: "font-(--dc-weight-body) whitespace-pre-line", children: description }) : _jsx(Markdown, { type: "embed", className: "font-(--dc-weight-body) whitespace-pre-line", children: description })), fields.length > 0 && (_jsx("div", { className: "grid gap-2", children: fields.map((field, index) => (_jsxs("div", { className: "min-w-0", style: { gridColumn: columns[index] }, children: [_jsx(Markdown, { type: "embed-title", className: "mb-0.5 text-start [unicode-bidi:plaintext] font-semibold whitespace-normal text-dc-text-strong", children: field.name }), _jsx(Markdown, { type: "embed-field", className: "text-start [unicode-bidi:plaintext] whitespace-pre-line", children: field.value })] }, index))) })), player && _jsx("div", { className: cn('mt-4!', thumbnail && 'col-span-2'), children: player }), isGallery && (_jsx("div", { className: cn('mt-4!', thumbnail && 'col-span-2'), children: _jsx(MediaGallery, { images: images, showAlt: showAlt, onOpen: (index) => {
                        const { src } = toImage(images[index]);
                        if (src)
                            onImageClick?.(src);
                    } }) })), image && !player && !isGallery && (_jsxs("div", { className: cn('relative mt-4! overflow-hidden rounded-[4px]', thumbnail && 'col-span-2'), children: [current?.failed ? _jsx(AttachmentImageError, { className: "w-full! max-w-[400px] rounded-[4px]" }) : (_jsx(ImageTarget, { type: onImageClick ? 'button' : undefined, className: "dc-focus-ring block max-w-full -outline-offset-4", onClick: onImageClick && (() => onImageClick(image)), children: _jsx("img", { className: cn('max-h-[300px] max-w-[min(100%,400px)]', onImageClick && 'cursor-zoom-in'), src: image, alt: imageDescription || title || 'Image', onLoad: ({ currentTarget: img }) => setMedia({ src: image, width: Math.round(Math.min(400, img.naturalWidth, 300 * img.naturalWidth / img.naturalHeight)), failed: false }), onError: () => setMedia({ src: image, width: 400, failed: true }) }) })), showAlt && imageDescription && !current?.failed && _jsx(AttachmentAltButton, { children: imageDescription }), video && !current?.failed && (_jsx("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center", children: _jsxs("div", { className: "flex h-12 rounded-[24px] bg-black/60 p-3 text-white *:pointer-events-auto *:cursor-pointer *:opacity-60 *:transition-opacity *:duration-250 *:hover:opacity-100 *:active:translate-y-px", children: [_jsx("button", { type: "button", "aria-label": "Play", className: "dc-focus-ring rounded-[4px]", onClick: video.onPlay, children: _jsx(Icon, { name: "play", size: 24, className: "mr-[-1px] ml-px" }) }), _jsx("a", { "aria-label": "Open Link", className: "dc-focus-ring rounded-[4px]", href: video.url, target: "_blank", rel: "noreferrer", children: _jsx(OpenIcon, {}) })] }) }))] })), (footer || timestamp) && (_jsxs("div", { className: cn('flex items-center text-[12px]/[16px] font-medium', thumbnail && 'col-span-2'), children: [footer?.iconUrl && _jsx("img", { className: "mr-2 size-5 shrink-0 rounded-full object-contain", src: footer.iconUrl, alt: "" }), _jsxs("span", { className: "min-w-0", children: [footer?.text, footer && timestamp && _jsx("span", { className: "mx-1 inline-block", children: "\u2022" }), timestamp] })] })), thumbnail && (_jsxs("div", { className: "relative col-start-2! row-start-1 row-end-[8] ml-4 self-start justify-self-end", children: [_jsx(ImageTarget, { type: onImageClick ? 'button' : undefined, className: "dc-focus-ring block rounded-[4px]", onClick: onImageClick && (() => thumbnailSrc && onImageClick(thumbnailSrc)), children: _jsx("img", { className: cn('max-h-20 w-max max-w-20 rounded-[4px]', onImageClick && 'cursor-zoom-in'), src: thumbnailSrc, alt: thumbnailDescription || 'Image' }) }), showAlt && thumbnailDescription && _jsx(AttachmentAltButton, { children: thumbnailDescription })] }))] }));
    if (!onRemove)
        return card;
    return (_jsxs("div", { className: cn('group/embed relative w-fit max-w-full', className), children: [card, _jsx("button", { type: "button", "aria-label": "Remove all embeds", onClick: onRemove, className: "dc-focus-ring absolute -top-0.5 -right-5 cursor-pointer rounded-[4px] p-0.5 text-dc-interactive-text opacity-0 group-focus-within/embed:opacity-100 group-hover/embed:opacity-100 hover:text-dc-interactive-text-hover", children: _jsx(Icon, { name: "x-small", size: 16 }) })] }));
}
function toImage(image) {
    return typeof image === 'string' ? { src: image } : (image ?? {});
}
function OpenIcon() {
    return (_jsx("svg", { className: "mx-0.5 mr-1 block size-6", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, children: _jsx("path", { transform: "translate(3 4)", d: "M16 0H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4v-2H2V4h14v10h-4v2h4c1.1 0 2-.9 2-2V2a2 2 0 0 0-2-2zM9 6l-4 4h3v6h2v-6h3L9 6z" }) }));
}
function EmbedTitle({ url, plain, children }) {
    const className = 'text-[16px]/[22px] font-semibold whitespace-normal';
    const title = plain ? _jsx("div", { className: className, children: children }) : _jsx(Markdown, { type: url ? 'embed-title-link' : 'embed-title', className: className, children: children });
    if (url)
        return _jsx("a", { className: "dc-focus-ring block rounded-[4px] text-dc-text-link hover:underline", href: url, children: title });
    return _jsx("div", { className: "text-dc-text-strong", children: title });
}
