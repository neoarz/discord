'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cn, moveFocus } from '../utils.js';
import { Avatar } from '../avatar/index.js';
import { ChannelIcon } from '../channel-icon/index.js';
import { Emoji } from '../emoji/index.js';
import { RoleCircle } from '../role-circle/index.js';
export { AutocompleteGif, AutocompleteGifs } from './autocomplete-gifs.js';
export { AutocompleteMessage } from './autocomplete-message.js';
export { AutocompleteCommand, AutocompleteCommandBrowser } from './autocomplete-commands.js';
/** The list above the message box. Put titles and options in it. */
export function Autocomplete({ label = 'Suggestions', className, ...props }) {
    function handleKeyDown(event) {
        moveFocus(event, '[role="option"]');
    }
    return (_jsx("div", { role: "listbox", "aria-label": label, className: cn('dc-scrollbar-thin flex max-h-[490px] max-w-[800px] min-w-[430px] flex-col overflow-y-auto rounded-[5px] bg-dc-background-surface-high pb-2 font-dc whitespace-nowrap shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]', className), onKeyDown: handleKeyDown, ...props }));
}
export function AutocompleteTitle({ children, query }) {
    return (_jsxs("h3", { className: "shrink-0 px-2 pt-3 pb-3 text-[14px]/[16px] font-medium text-dc-interactive-text", children: [children, query && _jsxs(_Fragment, { children: [" matching ", _jsx("strong", { className: "font-semibold text-dc-text-subtle", children: query })] })] }));
}
const ROW_CLASS = 'dc-focus-ring mx-2 block shrink-0 cursor-pointer rounded-[3px] p-2 text-left -outline-offset-2 dc-hover:bg-dc-interactive-background-hover aria-selected:bg-dc-interactive-background-hover';
export function AutocompleteOption({ children, description, subtext, avatar, status, channelType, emoji, roleColor, roleDot, image, selected = false, className, ...props }) {
    const start = avatar ? _jsx(Avatar, { src: avatar, size: 24, status: status })
        : channelType ? _jsx(ChannelIcon, { type: channelType, size: 16 })
            : emoji ? _jsx(Emoji, { value: emoji, className: "block size-5" })
                : image;
    return (_jsx("button", { type: "button", role: "option", "aria-selected": selected, className: cn(ROW_CLASS, (emoji || image) && 'py-1', className), ...props, children: _jsxs("span", { className: "flex min-h-4 items-center text-dc-interactive-text", children: [start && _jsx("span", { className: "mr-2 shrink-0", children: start }), _jsxs("span", { className: "min-w-[10ch] shrink truncate", children: [_jsxs("span", { className: "block truncate text-[16px]/[20px] text-dc-interactive-text-active", style: { color: roleDot ? undefined : roleColor }, children: [roleDot && _jsx(RoleCircle, { color: roleColor, className: "mr-1 inline-block" }), children] }), subtext && _jsx("span", { className: "mt-0.5 block truncate text-[12px]/[16px]", children: subtext })] }), description && _jsx("span", { className: "ml-4 min-w-[10ch] shrink-0 grow basis-[10ch] truncate text-right text-[12px]/[16px]", children: description })] }) }));
}
export function AutocompleteNitroOffer({ count, emoji, selected = false, className, ...props }) {
    return (_jsx("button", { type: "button", role: "option", "aria-selected": selected, className: cn(ROW_CLASS, className), ...props, children: _jsxs("span", { className: "-my-1 flex items-center", children: [_jsxs("span", { className: "min-w-[10ch] truncate text-[16px]/[20px] text-dc-interactive-text-active", children: ["Get ", count, " more matching emoji with Nitro"] }), _jsx("span", { className: "ml-auto flex pl-4", children: emoji.slice(0, 3).map((src) => (_jsx("span", { className: "flex size-6 items-center justify-center rounded-full bg-dc-background-base-lowest not-last:mask-[radial-gradient(circle_14px_at_32px_50%,transparent_13.5px,black_14px)]", children: _jsx("img", { className: "size-4 object-contain", src: src, alt: "" }) }, src))) })] }) }));
}
export function AutocompleteDivider() {
    return _jsx("div", { className: "mx-4 my-2 h-px shrink-0 bg-dc-border-subtle" });
}
const PLACEHOLDER_WIDTHS = [96, 72, 112, 64, 88];
export function AutocompleteLoading() {
    return (_jsx("div", { "aria-busy": "true", children: PLACEHOLDER_WIDTHS.map((width) => (_jsx("div", { className: "p-2", children: _jsx("div", { className: "mt-2 h-4 rounded-[16px] bg-dc-background-base-low", style: { width } }) }, width))) }));
}
