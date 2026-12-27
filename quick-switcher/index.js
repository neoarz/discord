'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment, useEffect, useLayoutEffect, useId, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { AvatarPile } from '../avatar-pile/index.js';
import { Avatar } from '../avatar/index.js';
import { Button } from '../button/index.js';
import { ChannelIcon } from '../channel-icon/index.js';
import { Icon } from '../icon/index.js';
import { ServerIcon } from '../server-icon/index.js';
import { Tooltip } from '../tooltip/index.js';
import arrow from '../assets/quick-switcher-arrow.js';
import firstArrow from '../assets/quick-switcher-arrow-1.js';
import secondArrow from '../assets/quick-switcher-arrow-2.js';
const PLATFORM_ICONS = { desktop: 'screen', mobile: 'mobile-phone', console: 'game-controller', roblox: 'roblox-neutral' };
const PLATFORM_ORDER = ['desktop', 'mobile', 'console', 'roblox'];
/** A bare `#` leaves these out. */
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
function initialGroups({ previous = [], drafts = [], mentionChannels = [], unread = [] }) {
    const seen = new Set(previous.slice(0, 3).map((item) => item.id));
    const groups = [];
    function add(header, items) {
        const rows = items.filter(({ id }) => !seen.has(id));
        if (!rows.length)
            return;
        groups.push({ header, items: rows });
        for (const item of rows)
            seen.add(item.id);
    }
    add('Drafts', drafts);
    add('Mentions', mentionChannels);
    add('Unread Channels', unread);
    if (previous.length)
        groups.unshift({ header: 'Previous Channels', items: previous.slice(0, groups.length ? 3 : 7) });
    return groups;
}
function search(props, query) {
    const { items, serverName } = props;
    const symbol = query.charAt(0);
    const mode = isModeSymbol(symbol) ? MODES[symbol] : undefined;
    const isGlobal = query.startsWith('@@');
    const text = (mode ? query.slice(isGlobal ? 2 : 1) : query).trim().toLowerCase();
    if (!mode && text === '')
        return initialGroups(props);
    const header = symbol === '@' && serverName && !isGlobal ? `Search friends and users in: ${serverName}` : mode?.header;
    const words = text.split(/\s+/);
    const isMatch = (word) => word.toLowerCase().includes(text);
    const rank = ({ name }) => (name.toLowerCase().startsWith(text) ? 0 : isMatch(name) ? 1 : 2);
    const matches = items.filter(({ name, type, keywords = [], detail, note }) => {
        const kind = searchType(type);
        if (mode && mode.type !== kind && !(mode.type === 'text' && text && kind === 'voice'))
            return false;
        if (mode?.type === 'game' && !text)
            return false;
        if (isMatch(name) || keywords.some(isMatch))
            return true;
        if (kind !== 'text' && kind !== 'voice')
            return false;
        const channel = name.toLowerCase();
        const remaining = words.filter((word) => !channel.includes(word));
        return remaining.length < words.length && remaining.every((word) => detail?.toLowerCase().includes(word) || note?.toLowerCase().includes(word));
    }).sort((a, b) => rank(a) - rank(b));
    if (mode)
        return [{ header, items: matches.slice(0, 100) }];
    const games = matches.filter((item) => item.type === 'game').slice(0, 3);
    const counts = new Map();
    const limited = matches.filter(({ type }) => {
        if (type === 'game')
            return false;
        const kind = VOICE_TYPES.includes(type) ? 'text' : searchType(type);
        const count = (counts.get(kind) ?? 0) + 1;
        counts.set(kind, count);
        return count <= 5;
    });
    const results = counts.size === 1 && !games.length ? matches.slice(0, 100) : limited.concat(games);
    return results.length ? [{ header, items: results }] : [];
}
/** Discord's Ctrl+K window. Put it in a ModalLayer to open it over a page. */
export function QuickSwitcher(props) {
    const { defaultQuery = '', autoFocus, onSelect, onAltEnter, onDismiss, showTutorial, className } = props;
    const [query, setQuery] = useState(defaultQuery);
    const [index, setIndex] = useState(0);
    const listRef = useRef(null);
    const tutorialRef = useRef(null);
    const id = useId();
    const results = [];
    const groups = search(props, query).map(({ header, items }) => {
        const start = results.length;
        results.push(...items);
        return { header, items, start };
    });
    const selected = Math.min(index, results.length - 1);
    const expanded = query !== '' && groups.length > 0;
    useLayoutEffect(() => {
        if (listRef.current)
            listRef.current.scrollTop = 0;
    }, [query]);
    useLayoutEffect(() => {
        // `scrollIntoView` would move the page along with the list.
        const list = listRef.current;
        const row = list?.querySelector('[aria-selected="true"]');
        if (list && row) {
            const lowest = row.offsetTop + row.offsetHeight - list.clientHeight;
            list.scrollTop = Math.min(Math.max(list.scrollTop, lowest), row.offsetTop);
        }
        const tutorial = tutorialRef.current;
        if (!tutorial)
            return;
        const shift = expanded && row ? Math.min(250, row.getBoundingClientRect().top - tutorial.getBoundingClientRect().top - 109) : 0;
        tutorial.style.setProperty('--arrow-y', `${shift}px`);
    }, [selected, expanded, query, showTutorial]);
    useEffect(() => {
        if (!tutorialRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            return;
        const animations = Array.from(tutorialRef.current.querySelectorAll('img'), (image) => image.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(3px)' }], { duration: 410, direction: 'alternate', easing: 'ease-in-out', iterations: Infinity }));
        return () => animations.forEach((animation) => animation.cancel());
    }, [showTutorial]);
    function handleKeyDown(event) {
        const key = event.key.toLowerCase();
        if (key === 'escape' || ((key === 'k' || key === 't') && (event.ctrlKey || event.metaKey))) {
            if (key === 'escape' && !query && !onDismiss)
                return;
            event.preventDefault();
            event.stopPropagation();
            if (key === 'escape' && query) {
                setQuery('');
                setIndex(0);
            }
            else
                onDismiss?.();
            return;
        }
        const step = key === 'arrowdown' ? 1 : key === 'arrowup' ? -1 : event.ctrlKey && CONTROL_STEPS[key];
        if (step) {
            event.preventDefault();
            if (results.length)
                setIndex((selected + step + results.length) % results.length);
        }
        const item = results[selected];
        if (key === 'enter' && item) {
            event.preventDefault();
            if (event.altKey)
                onAltEnter?.(item);
            else
                onSelect?.(item);
        }
    }
    const panel = (_jsxs("section", { "aria-label": "Quick Switcher", className: cn('w-full dc-scrollbar-thin max-h-full max-w-[680px] overflow-x-hidden overflow-y-auto rounded-[12px] border border-dc-border-subtle bg-dc-modal-background px-5 pt-5 pb-4 font-dc text-[16px]/[16px] text-dc-text shadow-dc-high', className), children: [_jsx("input", { className: "block h-[70px] w-full rounded-[8px] border border-dc-input-border bg-dc-input-background px-3 text-[20px]/[24px] font-normal text-dc-text outline-none placeholder:text-dc-input-placeholder-text", role: "combobox", "aria-label": "Quick Switcher", "aria-expanded": expanded, "aria-autocomplete": "list", "aria-controls": id, "aria-activedescendant": expanded && selected >= 0 ? `${id}-${selected}` : undefined, placeholder: "Where would you like to go?", spellCheck: false, 
                // oxlint-disable-next-line jsx-a11y/no-autofocus
                autoFocus: autoFocus, value: query, onChange: ({ target }) => {
                    setQuery(target.value);
                    setIndex(0);
                }, onKeyDown: handleKeyDown }), _jsxs("div", { className: "h-[262px]", children: [groups.length > 0 && (_jsx("div", { ref: listRef, id: id, role: "listbox", "aria-label": "Results", className: "dc-scrollbar relative top-4 -mr-[17px] h-[236px] overflow-y-auto pb-2.5 [scrollbar-gutter:stable] [&::-webkit-scrollbar-track]:bg-dc-background-mod-normal", children: groups.map(({ header, items, start }) => (_jsxs(Fragment, { children: [header && _jsx("div", { className: "flex h-[34px] items-baseline overflow-hidden px-2.5 text-[14px]/[30px] font-medium tracking-[0.025em] text-dc-interactive-text", children: _jsx("span", { className: "mt-1", children: header }) }), items.map((item, i) => (_jsx(Result, { id: `${id}-${start + i}`, item: item, selected: start + i === selected, onHover: () => setIndex(start + i), onClick: () => onSelect?.(item) }, item.id)))] }, header ?? 'results'))) })), groups.length === 0 && query !== '' && (_jsxs("div", { className: "flex h-full flex-col justify-center text-center font-medium", children: [_jsx("div", { className: "text-[16px]/[20px] text-dc-text-muted", children: "Can\u2019t seem to find what you\u2019re looking for?" }), _jsx("a", { className: "text-[14px]/[16px] text-dc-text-link hover:underline", href: "https://support.discord.com/hc/en-us/articles/115000070311", children: "Learn more about Quick Switcher" })] }))] }), _jsxs("div", { className: cn('pt-2.5 text-dc-text-subtle', query !== '' && 'border-t border-dc-border-subtle'), children: [_jsx("span", { className: "mr-[3px] text-[12px]/[1.2857142857142858] font-semibold text-dc-text-feedback-positive", children: "Protip:" }), _jsxs("span", { className: "text-[12px]/[16px]", children: ["Start searches with", ' ', Object.entries(MODES).map(([symbol, { label }]) => (_jsxs("span", { children: [_jsx(Tooltip, { label: label, children: _jsx("span", { className: "rounded-[4px] bg-dc-background-base-lowest px-1 py-0.5 font-dc-mono", children: symbol }) }), ' '] }, symbol))), "to narrow results. ", _jsx("a", { className: "text-dc-text-link hover:underline", href: "https://support.discord.com/hc/en-us/articles/115000070311", children: "Learn more" })] })] })] }));
    if (!showTutorial)
        return panel;
    return (_jsxs("div", { className: "relative w-full max-w-[680px]", children: [panel, _jsxs("div", { ref: tutorialRef, className: "pointer-events-none absolute -inset-x-15 -top-20 font-dc text-white transition-opacity duration-200 ease-in-out starting:opacity-0", children: [_jsxs("div", { className: "relative top-2.5 h-15 overflow-hidden pt-[30px] text-center text-[18px]/[24px] font-medium", children: [_jsx("div", { "aria-hidden": expanded, className: cn('absolute w-full motion-safe:transition-[opacity,translate] motion-safe:duration-150 motion-safe:ease-in-out', expanded && '-translate-y-full opacity-0'), children: "Search for servers, channels or DMs" }), _jsx("div", { "aria-hidden": !expanded, className: cn('absolute w-full motion-safe:transition-[opacity,translate] motion-safe:duration-150 motion-safe:ease-in-out', !expanded && 'translate-y-full opacity-0'), children: "Select a result and press ENTER to jump to it" })] }), ['left-0', 'right-0 -scale-x-100'].map((side) => (_jsxs("div", { className: cn('absolute top-0', side), children: [_jsx("div", { className: cn('absolute top-[118px] w-max motion-safe:translate-y-[var(--arrow-y)] motion-safe:transition-[translate] motion-safe:duration-200', expanded && 'motion-reduce:opacity-0'), children: _jsx("img", { src: arrow, alt: "" }) }), _jsx("div", { className: cn('absolute top-0 w-max origin-top-left rotate-[40deg] motion-safe:transition-[translate,opacity] motion-safe:duration-200', expanded ? 'translate-y-3 opacity-0' : 'translate-x-2.5 translate-y-6'), children: _jsx("img", { src: firstArrow, alt: "" }) }), _jsx("div", { className: cn('absolute top-0 w-max origin-top-left translate-x-[85px] rotate-[70deg] motion-safe:transition-[translate,opacity] motion-safe:duration-200', expanded && '-translate-y-2.5 opacity-0'), children: _jsx("img", { src: secondArrow, alt: "" }) })] }, side)))] })] }));
}
const CHANNEL_NAMES = {
    text: 'Text Channel', rules: 'Text Channel', voice: 'Voice Channel', stage: 'Stage Channel',
    announcements: 'Announcement Channel', forum: 'Forum Channel', media: 'Media Channel', app: 'App Channel', thread: 'Thread',
};
function resultLabel({ name, type, note, detail, mentionCount = 0, private: isPrivate }) {
    const unread = mentionCount > 0 ? `, ${mentionCount} unread ${mentionCount === 1 ? 'message' : 'messages'}` : '';
    if (type === 'group')
        return `${name}, Group Message${unread}`;
    if (type === 'user')
        return [name, 'User', note].filter(Boolean).join(', ') + unread;
    if (type === 'server')
        return `${name}, Server`;
    if (type === 'game' || type === 'page')
        return undefined;
    const kind = type === 'thread' && isPrivate ? 'Private Thread' : CHANNEL_NAMES[type];
    return [name, kind, detail].filter(Boolean).join(', ');
}
function Result({ id, item, selected, onHover, onClick }) {
    const { type, name, note = DEFAULT_NOTES[type], detail, unread, mentionCount = 0 } = item;
    return (_jsxs("div", { id: id, role: "option", "aria-label": resultLabel(item), "aria-selected": selected, tabIndex: -1, className: cn('flex h-[34px] cursor-pointer items-baseline overflow-hidden rounded-[3px] px-2.5 text-[16px]/[34px] font-medium text-dc-interactive-text', (unread || mentionCount > 0) && 'text-dc-text-strong', selected && 'bg-dc-interactive-background-selected'), onMouseMove: onHover, onClick: onClick, children: [_jsx("span", { className: "mr-[5px] flex w-5 shrink-0 items-center justify-center self-center text-dc-interactive-text", children: _jsx(ResultImage, { item: item }) }), _jsxs("span", { className: "flex min-w-0 flex-auto items-baseline whitespace-nowrap", children: [_jsx("span", { className: "mr-1 truncate", children: name }), mentionCount > 0 && (_jsx("span", { className: "mr-1 shrink-0 rounded-[3px] bg-dc-background-feedback-notification px-1.5 py-[3px] text-[12px]/[12px] font-medium text-white shadow-[0_1px_0_#0000003d,inset_0_1px_0_#ffffff29] text-shadow-[0_1px_0_#0000003d]", children: mentionCount })), item.voiceUsers && item.voiceUsers.length > 0 && _jsx(AvatarPile, { look: "compact", className: "shrink-0 self-center", users: item.voiceUsers, max: 4 }), note && _jsx("span", { className: type === 'user' ? 'shrink-0 font-normal opacity-60' : 'mt-px truncate text-[10px]/[14px] font-semibold text-dc-text-muted', children: note })] }), item.platforms && (_jsx("span", { className: "ml-3 flex min-w-[68px] justify-end gap-1 self-center text-dc-icon-muted", children: PLATFORM_ORDER.filter((platform) => item.platforms?.includes('roblox') ? platform === 'roblox' : item.platforms?.includes(platform)).map((platform) => (_jsxs("span", { className: "grid size-5 place-items-center", children: [_jsx(Icon, { name: PLATFORM_ICONS[platform], size: 16 }), _jsx("span", { className: "sr-only capitalize", children: platform })] }, platform))) })), detail && _jsx("span", { className: "ml-1 max-w-[140px] min-w-0 self-center truncate text-[14px]/[18px] text-dc-interactive-text opacity-60", children: detail })] }));
}
function ResultImage({ item: { type, name, image, icon = 'link', status, mobile, private: isPrivate, ageRestricted, spoiler } }) {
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
    return _jsx(ChannelIcon, { type: type, private: isPrivate, ageRestricted: ageRestricted, spoiler: spoiler, size: 16, className: "text-current" });
}
export function QuickSwitcherButton({ className, children = 'Find or start a conversation', ...props }) {
    return (_jsx("div", { className: "flex h-[49px] shrink-0 items-center border-b border-dc-border-subtle px-2", children: _jsx(Button, { variant: "secondary", size: "sm", fullWidth: true, className: className, ...props, children: _jsx(Tooltip, { label: children, whenTruncated: true, children: _jsx("span", { className: "block truncate", children: children }) }) }) }));
}
