'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn, isImageUrl } from '../utils.js';
import { Icon, isIconName } from '../icon/index.js';
import { Popout } from '../popout/index.js';
import { Tooltip } from '../tooltip/index.js';
export { EMOJI_SECTIONS } from './emoji-sections.js';
const TWEMOJI_URL = 'https://cdn.jsdelivr.net/gh/jdecked/twemoji@17.0.2/assets/svg';
const ZERO_WIDTH_JOINER = '\u200d';
function twemojiUrl(emoji) {
    // Twemoji file names drop the variation selector unless the emoji is a joined sequence.
    const normalized = emoji.includes(ZERO_WIDTH_JOINER) ? emoji : emoji.replaceAll('\ufe0f', '');
    return `${TWEMOJI_URL}/${Array.from(normalized, (part) => part.codePointAt(0)?.toString(16)).join('-')}.svg`;
}
const TOOLTIP_DELAY_MS = 300;
export function Emoji({ value, name, popout, lazy, className }) {
    if (!name)
        return _jsx(EmojiImage, { value: value, lazy: lazy, className: className });
    const tooltip = (_jsx(Tooltip, { delay: TOOLTIP_DELAY_MS, className: "max-w-[272px] text-left", label: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(EmojiImage, { value: value, className: "size-12! shrink-0" }), _jsxs("span", { className: "min-w-0 flex-1", children: [_jsxs("span", { className: "block truncate", children: [":", name, ":"] }), popout && _jsx("span", { className: "block font-normal text-dc-text-subtle", children: "Click to learn more" })] })] }), children: _jsx("span", { role: popout ? 'button' : undefined, tabIndex: 0, "aria-label": `:${name}:`, className: cn('inline-block dc-focus-ring', popout && 'cursor-pointer'), onKeyDown: popout ? clickOnKey : undefined, children: _jsx(EmojiImage, { value: value, lazy: lazy, className: className }) }) }));
    if (!popout)
        return tooltip;
    return _jsx(Popout, { content: popout, align: "center", children: _jsx("span", { className: "inline-block", children: tooltip }) });
}
function clickOnKey(event) {
    if (event.key !== 'Enter' && event.key !== ' ')
        return;
    event.preventDefault();
    event.currentTarget.click();
}
function EmojiImage({ value, lazy, className }) {
    const classes = cn('dc-emoji inline size-[1.375em] object-contain align-bottom', className);
    if (isIconName(value))
        return _jsx(Icon, { name: value, className: classes });
    const isUrl = isImageUrl(value);
    return _jsx("img", { loading: lazy ? 'lazy' : undefined, className: classes, src: isUrl ? value : twemojiUrl(value), alt: isUrl ? '' : value });
}
