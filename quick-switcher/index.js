'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { AvatarPile } from '../avatar-pile/index.js';
import { Avatar } from '../avatar/index.js';
import { ChannelIcon } from '../channel-icon/index.js';
import { Icon } from '../icon/index.js';
import { ServerIcon } from '../server-icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const PLATFORM_ICONS = { desktop: 'screen', mobile: 'mobile-phone', console: 'game-controller', roblox: 'roblox-neutral' };
const PLATFORM_ORDER = ['desktop', 'mobile', 'console', 'roblox'];
/** `!` finds these, `#` the other channels. */
const VOICE_TYPES = ['voice', 'stage'];
const MODES = {
    '@': { type: 'user', header: 'Searching All Users', label: 'Usernames' },
    '#': { type: 'text', header: 'Searching Text Channels', label: 'Text Channels' },
    '!': { type: 'voice', header: 'Searching Voice Channels', label: 'Voice Channels' },
    '*': { type: 'server', header: 'Searching Servers', label: 'Servers' },
    $: { type: 'game', header: 'Searching Game Profiles', label: 'Game Profiles' },
};
const DEFAULT_NOTES = { server: 'Server', game: 'Game Profile' };
const CONTROL_STEPS = { n: 1, p: -1 };
function isModeSymbol(symbol) {
    return Object.hasOwn(MODES, symbol);
}
function searchType(type) {
    if (type === 'server' || type === 'user' || type === 'group' || type === 'game' || type === 'page')
        return type;
    return VOICE_TYPES.includes(type) ? 'voice' : 'text';
}
function search(items, previous, query, serverName) {
    const symbol = query.charAt(0);
    const mode = isModeSymbol(symbol) ? MODES[symbol] : undefined;
    const isGlobal = query.startsWith('@@');
    const text = (mode ? query.slice(isGlobal ? 2 : 1) : query).trim().toLowerCase();
    if (!mode && text === '')
        return { header: previous.length > 0 ? 'Previous Channels' : undefined, results: previous };
    const header = symbol === '@' && serverName && !isGlobal ? `Search friends and users in: ${serverName}` : mode?.header;
    const isEmptyGameSearch = mode?.type === 'game' && text === '';
    const isMatch = (word) => word.toLowerCase().includes(text);
    const rank = ({ name }) => (name.toLowerCase().startsWith(text) ? 0 : isMatch(name) ? 1 : 2);
    const results = items
        .filter(({ name, type, keywords = [] }) => (!mode || searchType(type) === mode.type) && !isEmptyGameSearch && [name, ...keywords].some(isMatch))
        .toSorted((a, b) => rank(a) - rank(b));
    return { header, results };
}
/** Discord's Ctrl+K window. Put it in a ModalLayer to open it over a page. */
export function QuickSwitcher({ items, previous = [], serverName, defaultQuery = '', autoFocus, onSelect, className }) {
    const [query, setQuery] = useState(defaultQuery);
    const [selected, setSelected] = useState(0);
    const listRef = useRef(null);
    const id = useId();
    const { header, results } = search(items, previous, query, serverName);
    useEffect(() => {
        // `scrollIntoView` would move the page along with the list.
        const list = listRef.current;
        const row = list?.querySelector('[aria-selected="true"]');
        if (!list || !row)
            return;
        const lowest = row.offsetTop + row.offsetHeight - list.clientHeight;
        list.scrollTop = Math.min(Math.max(list.scrollTop, lowest), row.offsetTop);
    }, [selected]);
    function handleKeyDown(event) {
        const step = event.ctrlKey ? CONTROL_STEPS[event.key] : { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (step && results.length > 0) {
            event.preventDefault();
            setSelected((selected + step + results.length) % results.length);
        }
        if (event.key === 'Escape' && query !== '') {
            event.preventDefault();
            event.stopPropagation();
            setQuery('');
            setSelected(0);
        }
        const item = results[selected];
        if (event.key === 'Enter' && item)
            onSelect?.(item);
    }
    return (_jsxs("section", { "aria-label": "Quick Switcher", className: cn('w-full dc-scrollbar-thin max-h-full max-w-[680px] overflow-x-hidden overflow-y-auto rounded-[12px] border border-dc-border-subtle bg-dc-modal-background px-5 pt-5 pb-4 font-dc text-[16px]/[16px] text-dc-text shadow-dc-high', className), children: [_jsx("input", { className: "block h-[70px] w-full rounded-[8px] border border-dc-input-border bg-dc-input-background px-3 text-[20px]/[24px] font-normal text-dc-text outline-none placeholder:text-dc-input-placeholder-text", role: "combobox", "aria-label": "Quick Switcher", "aria-expanded": results.length > 0, "aria-controls": id, "aria-activedescendant": results.length > 0 ? `${id}-${selected}` : undefined, placeholder: "Where would you like to go?", spellCheck: false, 
                // oxlint-disable-next-line jsx-a11y/no-autofocus
                autoFocus: autoFocus, value: query, onChange: ({ target }) => {
                    setQuery(target.value);
                    setSelected(0);
                }, onKeyDown: handleKeyDown }), _jsxs("div", { className: "h-[262px]", children: [(header || results.length > 0) && (_jsxs("div", { ref: listRef, id: id, role: "listbox", "aria-label": "Results", className: "dc-scrollbar relative top-4 -mr-[17px] h-[236px] overflow-y-auto pb-2.5 [scrollbar-gutter:stable] [&::-webkit-scrollbar-track]:bg-dc-background-mod-normal", children: [header && _jsx("div", { className: "flex h-[34px] items-baseline overflow-hidden px-2.5 text-[14px]/[30px] font-medium tracking-[0.025em] text-dc-interactive-text", children: _jsx("span", { className: "mt-1", children: header }) }), results.map((item, index) => (_jsx(Result, { id: `${id}-${index}`, item: item, selected: index === selected, onHover: () => setSelected(index), onClick: () => onSelect?.(item) }, item.id)))] })), !header && results.length === 0 && query !== '' && (_jsxs("div", { className: "flex h-full flex-col justify-center text-center font-medium", children: [_jsx("div", { className: "text-[16px]/[20px] text-dc-text-muted", children: "Can\u2019t seem to find what you\u2019re looking for?" }), _jsx("a", { className: "text-[14px]/[16px] text-dc-text-link hover:underline", href: "https://support.discord.com/hc/en-us/articles/115000070311", children: "Learn more about Quick Switcher" })] }))] }), _jsxs("div", { className: cn('pt-2.5 text-dc-text-subtle', query !== '' && 'border-t border-dc-border-subtle'), children: [_jsx("span", { className: "mr-[3px] text-[12px]/[1.2857142857142858] font-semibold text-dc-text-feedback-positive", children: "Protip:" }), _jsxs("span", { className: "text-[12px]/[16px]", children: ["Start searches with", ' ', Object.entries(MODES).map(([symbol, { label }]) => (_jsxs("span", { children: [_jsx(Tooltip, { label: label, children: _jsx("span", { className: "rounded-[4px] bg-dc-background-base-lowest px-1 py-0.5 font-dc-mono", children: symbol }) }), ' '] }, symbol))), "to narrow results. ", _jsx("a", { className: "text-dc-text-link hover:underline", href: "https://support.discord.com/hc/en-us/articles/115000070311", children: "Learn more" })] })] })] }));
}
function Result({ id, item, selected, onHover, onClick }) {
    const { type, name, note = DEFAULT_NOTES[type], detail, unread, mentionCount = 0 } = item;
    return (_jsxs("div", { id: id, role: "option", "aria-selected": selected, tabIndex: -1, className: cn('flex h-[34px] cursor-pointer items-baseline overflow-hidden rounded-[3px] px-2.5 text-[16px]/[34px] font-medium text-dc-interactive-text', (unread || mentionCount > 0) && 'text-dc-text-strong', selected && 'bg-dc-interactive-background-selected'), onMouseMove: onHover, onClick: onClick, children: [_jsx("span", { className: "mr-[5px] flex w-5 shrink-0 items-center justify-center self-center text-dc-interactive-text", children: _jsx(ResultImage, { item: item }) }), _jsxs("span", { className: "flex min-w-0 flex-auto items-baseline whitespace-nowrap", children: [_jsx("span", { className: "mr-1 truncate", children: name }), mentionCount > 0 && (_jsx("span", { className: "mr-1 shrink-0 rounded-[3px] bg-dc-background-feedback-notification px-1.5 py-[3px] text-[12px]/[12px] font-medium text-white shadow-[0_1px_0_#0000003d,inset_0_1px_0_#ffffff29] text-shadow-[0_1px_0_#0000003d]", children: mentionCount })), item.voiceUsers && item.voiceUsers.length > 0 && _jsx(AvatarPile, { className: "shrink-0 self-center", users: item.voiceUsers, max: 4 }), note && _jsx("span", { className: type === 'user' ? 'shrink-0 font-normal opacity-60' : 'mt-px truncate text-[10px]/[14px] font-semibold text-dc-text-muted', children: note })] }), item.platforms && (_jsx("span", { className: "ml-3 flex min-w-[68px] justify-end gap-1 self-center text-dc-icon-muted", children: PLATFORM_ORDER.filter((platform) => item.platforms?.includes('roblox') ? platform === 'roblox' : item.platforms?.includes(platform)).map((platform) => (_jsxs("span", { className: "grid size-5 place-items-center", children: [_jsx(Icon, { name: PLATFORM_ICONS[platform], size: 16 }), _jsx("span", { className: "sr-only capitalize", children: platform })] }, platform))) })), detail && _jsx("span", { className: "ml-1 max-w-[140px] min-w-0 self-center truncate text-[14px]/[18px] text-dc-interactive-text opacity-60", children: detail })] }));
}
function ResultImage({ item: { type, name, image, icon = 'link', status, mobile, private: isPrivate } }) {
    if (type === 'page')
        return _jsx(Icon, { name: icon, size: 16 });
    if ((type === 'user' || type === 'group') && image)
        return _jsx(Avatar, { src: image, size: 20, status: status, mobile: mobile });
    if (type === 'server')
        return _jsx(ServerIcon, { name: name, src: image, size: 20, className: "rounded-[3px] leading-[1]" });
    if (image)
        return _jsx("img", { className: cn('size-5 object-cover', type === 'game' ? 'rounded-[2px]' : 'rounded-[3px]'), src: image, alt: "" });
    if (type === 'user' || type === 'group' || type === 'game')
        return _jsx(Icon, { name: type === 'game' ? 'apps' : 'group', size: 16 });
    return _jsx(ChannelIcon, { type: type, private: isPrivate, size: 16, className: "text-current" });
}
export function QuickSwitcherButton({ className, children = 'Find or start a conversation', ...props }) {
    return (_jsx("div", { className: "flex h-[49px] shrink-0 items-center border-b border-dc-border-subtle px-2", children: _jsx("button", { type: "button", className: cn('dc-focus-ring w-full cursor-pointer truncate rounded-[8px] border border-dc-input-border bg-dc-input-background px-3 py-2.5 text-left text-[14px]/[14px] font-medium text-dc-text-muted', className), ...props, children: children }) }));
}
