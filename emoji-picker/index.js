'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { memo, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { cn, moveFocus } from '../utils.js';
import { Button } from '../button/index.js';
import { Emoji, EmojiImage, EMOJI_SECTIONS } from '../emoji/index.js';
import { EXPRESSION_PICKER_LOCKED_CLASS, PICKER_PULSE, ExpressionPickerNewBadge, pickerCellId, pickerGridTarget, pickerSectionInView, ExpressionPickerHeading, ExpressionPickerInspector, ExpressionPickerLockedDivider, ExpressionPickerNitroBar, ExpressionPickerRail, ExpressionPickerRailItem, ExpressionPickerRailSeparator } from '../expression-picker/index.js';
import { Icon } from '../icon/index.js';
import { SearchBar } from '../search-bar/index.js';
import { Tooltip } from '../tooltip/index.js';
import { WishlistButton } from '../wishlist-button/index.js';
export { EMOJI_PICKER_SECTIONS } from './emoji-picker-sections.js';
const LONG_RAIL = 7;
const FIRST_OWN_SECTION = EMOJI_SECTIONS[0]?.name ?? '';
export function EmojiPicker({ sections, type = 'chat', defaultQuery = '', defaultSkinTone, defaultSkinTonesOpen, defaultCollapsed = [], defaultInspected, className, superReaction = false, onSelect, onToggleFavorite, onWishlistChange, onSuperReactionChange, showAddEmoji = true, onAddEmoji, onNitroClick }) {
    const [query, setQuery] = useState(defaultQuery);
    const [collapsed, setCollapsed] = useState(defaultCollapsed);
    const [selectedSection, setSelectedSection] = useState(sections[0]?.name);
    const [skinTone, setSkinTone] = useState(defaultSkinTone ?? 'none');
    const [pointed, setPointed] = useState(() => findEmoji(sections, defaultInspected));
    const [expanded, setExpanded] = useState([]);
    const listId = useId();
    const listRef = useRef(null);
    const columns = useColumns(listRef);
    const search = toSearchKey(query);
    const keywords = useKeywords(search !== '');
    const searchRef = useRef(null);
    const [more, setMore] = useState();
    const [pulse, setPulse] = useState();
    const results = useMemo(() => searchEmoji(sections, search, keywords), [sections, search, keywords]);
    const visible = search ? results.filter(({ section, emoji }) => !collapsed.includes(LOCKED_RESULTS) || !(section.locked || emoji.locked)) : results.filter(({ section }) => !collapsed.includes(section.name));
    const inspected = visible.find(({ emoji, section }) => emoji === pointed?.emoji && section === pointed.section) ?? visible[0];
    const activeId = more ? pickerCellId(listId, more.name) : inspected && pickerCellId(listId, inspected.section.name, inspected.emoji.name);
    const source = inspected && (inspected.emoji.source ?? inspected.section.server ?? sections.find((section) => section.server && section.emoji.some((emoji) => emoji.value === inspected.emoji.value))?.server);
    const unlockedCount = results.filter(({ emoji, section }) => !emoji.locked && !section.locked).length;
    const moreLabel = more && (expanded.includes(more.name) ? 'View less emoji' : 'View all server emoji');
    const superLabel = superReaction ? 'Super Reactions enabled' : 'Enable Super Reactions';
    const hasServers = sections.some(({ server }) => server);
    const firstOwnSection = sections.findIndex(({ name }) => name === FIRST_OWN_SECTION);
    function find(text) {
        setQuery(text);
        setPointed(undefined);
        setMore(undefined);
        if (listRef.current)
            listRef.current.scrollTop = 0;
        setSelectedSection(sections[0]?.name);
    }
    function toggle(name) {
        setMore(undefined);
        setCollapsed(collapsed.includes(name) ? collapsed.filter((candidate) => candidate !== name) : [...collapsed, name]);
    }
    function open(name) {
        // The sections are not in the list during a search.
        flushSync(() => {
            if (query)
                find('');
            setSelectedSection(name);
        });
        const list = listRef.current;
        const section = list?.children[sections.findIndex((candidate) => candidate.name === name)];
        if (list && section)
            list.scrollTop += section.getBoundingClientRect().top - list.getBoundingClientRect().top;
    }
    const inspect = useCallback((item) => {
        setPointed(item);
        setMore(undefined);
    }, []);
    const activate = useCallback((emoji, event) => {
        if (event.altKey) {
            if (!emoji.favorite)
                setPulse(emoji);
            onToggleFavorite?.(emoji);
        }
        else
            onSelect?.(emoji, toSkinTone(emoji, skinTone), !event.shiftKey);
    }, [skinTone, onSelect, onToggleFavorite]);
    function navigate(event) {
        const target = pickerGridTarget(event, listRef.current);
        if (!target)
            return;
        const section = sections.find((item) => item.name === target.dataset.section);
        if (!section)
            return;
        const emoji = section.emoji.find((item) => item.name === target.dataset.discordCell);
        if (event.key === 'Enter') {
            if (emoji)
                activate(emoji, event);
            else
                target.click();
        }
        else if (emoji)
            inspect({ emoji, section });
        else
            setMore(section);
    }
    function cell(emoji, section) {
        return _jsx(EmojiPickerCell, { id: pickerCellId(listId, section.name, emoji.name), emoji: emoji, section: section, skinTone: skinTone, selected: !more && inspected?.emoji === emoji && inspected.section === section, pulse: pulse === emoji, onPulse: setPulse, hideLock: Boolean(search || section.locked), onInspect: inspect, onSelect: activate }, `${section.name} ${emoji.name}`);
    }
    /** A locked server ends with a button in its last cell, in the third row or after all of its emoji. */
    function cells(section) {
        if (type === 'chat' && section.top && section.server) {
            const recent = section.emoji.filter((emoji) => emoji.tag === 'new').slice(0, Math.min(3, columns));
            const top = section.emoji.filter((emoji) => !recent.includes(emoji)).slice(0, columns - recent.length);
            return (_jsxs(_Fragment, { children: [top.map((emoji) => cell(emoji, section)), recent.length > 0 && (_jsxs("div", { className: "group/new relative mb-5 flex", children: [_jsx("div", { className: cn('flex rounded-t-[4px] ring-1 ring-[#2d7d46] group-hover/new:ring-[#2d7d46]/50', recent.length > 1 && (top.length ? 'rounded-bl-[4px]' : 'rounded-br-[4px]')), children: recent.map((emoji) => cell(emoji, section)) }), _jsx(ExpressionPickerNewBadge, { alignRight: top.length > 0 })] }))] }));
        }
        const limit = 3 * columns;
        if (!section.locked || !section.server || section.emoji.length <= limit)
            return section.emoji.map((emoji) => cell(emoji, section));
        const isExpanded = expanded.includes(section.name);
        return (_jsxs(_Fragment, { children: [(isExpanded ? section.emoji : section.emoji.slice(0, limit - 1)).map((emoji) => cell(emoji, section)), _jsx("button", { type: "button", id: pickerCellId(listId, section.name), role: "gridcell", tabIndex: more === section ? 0 : -1, "data-discord-cell": "", "data-section": section.name, "data-discord-inspected": more === section || undefined, onMouseMove: () => setMore(section), onFocus: () => setMore(section), "aria-label": isExpanded ? 'View less emoji' : 'View all server emoji', className: "group/more size-12 cursor-pointer rounded-full p-1 text-white outline-none focus-visible:ring-2 focus-visible:ring-dc-interactive-text-hover focus-visible:ring-inset dc-light:text-[#060607]", onClick: () => {
                        setExpanded(isExpanded ? expanded.filter((name) => name !== section.name) : [...expanded, section.name]);
                        if (isExpanded)
                            open(section.name);
                    }, children: _jsx(MoreIcon, { isExpanded: isExpanded }) })] }));
    }
    return (_jsxs("div", { className: cn('relative grid grid-cols-[48px_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] font-dc text-dc-text', type === 'chat' ? 'h-full' : 'h-[440px] w-[498px] overflow-hidden rounded-[8px] bg-dc-background-surface-high', type === 'reaction' && (superReaction ? 'shadow-[0_0_0_2px_var(--dc-background-brand),0_0_100px_color-mix(in_srgb,var(--dc-background-brand)_50%,transparent)]' : 'shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]'), className), children: [_jsxs("div", { className: cn('relative z-2 col-span-2 flex items-center gap-3 border-b border-dc-border-subtle px-4 pb-3', type === 'reaction' && 'pt-4'), children: [_jsx(SearchBar, { ref: searchRef, "aria-label": "Search emoji", role: "combobox", "aria-haspopup": "grid", "aria-autocomplete": "list", "aria-controls": listId, "aria-expanded": true, "aria-activedescendant": activeId, onKeyDown: navigate, placeholder: moreLabel ?? (pointed ? emojiLabel(pointed.emoji) : type === 'chat' ? 'Find the perfect emoji' : `Find the perfect ${superReaction ? 'Super Reaction' : 'reaction'}`), value: query, onChange: (event) => find(event.currentTarget.value) }), type === 'reaction' && (_jsx(Tooltip, { label: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(Icon, { name: "nitro-wheel", size: 20 }), superLabel] }), children: _jsx("button", { type: "button", "aria-label": superLabel, "aria-pressed": superReaction, className: "shrink-0 cursor-pointer rounded-[16px] bg-dc-background-base-lowest p-1.5 text-dc-text outline-none transition-[background-color] duration-250 ease-out focus-visible:shadow-[0_0_8px_var(--dc-brand-500)] aria-pressed:bg-dc-brand-500 aria-pressed:text-white", onClick: () => onSuperReactionChange?.(!superReaction), children: _jsx(Icon, { name: "super-reaction", size: 20, className: cn('transition-[rotate] duration-500 motion-reduce:transition-none', superReaction && 'rotate-360') }) }) })), _jsx(EmojiPickerSkinTones, { defaultValue: defaultSkinTone, defaultOpen: defaultSkinTonesOpen, onSelect: (tone) => { setSkinTone(tone); searchRef.current?.focus(); } }), showAddEmoji && _jsx(Button, { variant: "secondary", size: "sm", className: "h-10", onClick: onAddEmoji, children: "Add Emoji" })] }), _jsx(ExpressionPickerRail, { className: "row-span-2", shortcut: firstOwnSection >= LONG_RAIL ? { index: firstOwnSection, label: 'Scroll to Unicode emoji', icon: 'reaction', onClick: () => open(FIRST_OWN_SECTION) } : undefined, children: sections.map(({ name, icon, server, locked, top }, index) => (_jsxs("div", { children: [hasServers && !server && sections[index - 1]?.server && !sections[index - 1]?.top && _jsx(ExpressionPickerRailSeparator, {}), _jsx(ExpressionPickerRailItem, { label: name, icon: top ? 'trophy' : icon, server: top ? undefined : server, locked: locked, selected: !search && name === selectedSection, className: cn((top || !server) && icon !== 'clock' && 'mb-0.5'), onClick: () => open(name) })] }, name))) }), _jsxs("div", { className: "relative min-h-0 overflow-hidden", children: [_jsxs("div", { id: listId, role: "grid", ref: listRef, onKeyDown: navigate, onScroll: ({ currentTarget }) => {
                            if (!search)
                                setSelectedSection(pickerSectionInView(currentTarget, 0) ?? sections[0]?.name);
                        }, className: "dc-scrollbar-thin h-full overflow-y-auto pb-2", children: [search && unlockedCount > 0 && _jsx("div", { role: "row", className: "flex flex-wrap pt-2 pl-2", children: results.slice(0, unlockedCount).map(({ emoji, section }) => cell(emoji, section)) }), search && results.length > unlockedCount && (_jsxs(_Fragment, { children: [unlockedCount > 0 && _jsx(ExpressionPickerLockedDivider, {}), _jsxs("section", { "aria-label": "Available with Nitro", className: EXPRESSION_PICKER_LOCKED_CLASS, children: [_jsx(ExpressionPickerHeading, { className: "bg-transparent", icon: "nitro-wheel", collapsed: collapsed.includes(LOCKED_RESULTS), onClick: () => toggle(LOCKED_RESULTS), children: "Available with Nitro" }), !collapsed.includes(LOCKED_RESULTS) && _jsx("div", { role: "row", className: "flex flex-wrap pl-2", children: results.slice(unlockedCount).map(({ emoji, section }) => cell(emoji, section)) })] })] })), search && results.length === 0 && _jsx("p", { className: "flex h-full items-center justify-center text-center text-[16px]/[20px] text-dc-text-muted", children: "No emoji match your search" }), !search && sections.map((section, index) => {
                                const isCollapsed = collapsed.includes(section.name);
                                const isNextLocked = sections[index + 1]?.locked;
                                const isBeforeLocked = !section.locked && isNextLocked;
                                const isLastLocked = section.locked && !isNextLocked;
                                return (_jsxs("section", { "aria-label": section.name, className: cn(!isCollapsed && !isBeforeLocked && !isLastLocked && 'pb-3 last:pb-0', section.locked && EXPRESSION_PICKER_LOCKED_CLASS), children: [_jsx(ExpressionPickerHeading, { className: cn(section.locked && (section.name === selectedSection ? 'bg-dc-background-base-lower' : 'bg-transparent')), icon: section.top ? 'trophy' : section.icon, server: section.top ? undefined : section.server, collapsed: isCollapsed, onClick: () => toggle(section.name), children: section.top && section.server ? `Top Emoji in ${section.server.name}` : section.name }), !isCollapsed && _jsx("div", { role: "row", className: "flex flex-wrap pl-2", children: cells(section) }), isBeforeLocked && _jsx(ExpressionPickerLockedDivider, {}), isLastLocked && _jsx("hr", { className: "my-4 border-dc-border-normal" })] }, section.name));
                            })] }), _jsxs(ExpressionPickerNitroBar, { listRef: listRef, locked: search ? [] : sections.map(({ locked }) => locked), onClick: onNitroClick, leadingAction: _jsx(WishlistButton, { "aria-label": "Add Nitro to Wishlist", size: "sm", className: "bg-dc-control-secondary-background-hover backdrop-blur-none", onChange: onWishlistChange }), children: ["Unlock every emoji with ", _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: onNitroClick, children: "Nitro" })] })] }), moreLabel ? (_jsx(ExpressionPickerInspector, { title: moreLabel, children: _jsx(MoreIcon, { isExpanded: expanded.includes(more.name), small: true }) })) : inspected && (_jsx(ExpressionPickerInspector, { title: emojiLabel(inspected.emoji), source: source?.name, server: source, favorite: inspected.emoji.favorite, tag: inspected.emoji.tag, children: _jsx(Emoji, { value: toSkinTone(inspected.emoji, skinTone), className: "block size-7" }) }))] }));
}
function MoreIcon({ isExpanded, small }) {
    return (_jsxs("svg", { viewBox: "0 0 32 32", className: small ? 'size-7' : 'size-10', "aria-hidden": true, children: [_jsx("rect", { x: "0.5", y: "0.5", width: "31", height: "31", rx: "15.5", fill: "currentColor", stroke: "currentColor", strokeOpacity: "0.15", className: "fill-transparent group-hover/more:fill-current/10 group-focus-visible/more:fill-current/10" }), _jsx("path", { fill: "currentColor", transform: isExpanded ? 'rotate(180 16 16)' : undefined, d: "M10.1953 13.5286C10.4556 13.2682 10.8777 13.2682 11.1381 13.5286L16 18.3905L20.8619 13.5286C21.1223 13.2682 21.5444 13.2682 21.8047 13.5286C22.0651 13.7889 22.0651 14.211 21.8047 14.4714L16.4714 19.8047C16.2111 20.0651 15.7889 20.0651 15.5286 19.8047L10.1953 14.4714C9.93491 14.211 9.93491 13.7889 10.1953 13.5286Z" })] }));
}
/** The key of the locked results in the list of closed sections. No section can have it as a name. */
const LOCKED_RESULTS = '\0locked';
/** The words are many, so they load with the first search, as in Discord. */
function useKeywords(searching) {
    const [keywords, setKeywords] = useState();
    useEffect(() => {
        if (searching && !keywords)
            import('./emoji-picker-keywords.js').then((module) => setKeywords(module.EMOJI_PICKER_KEYWORDS));
    }, [searching, keywords]);
    return keywords;
}
function useColumns(listRef) {
    const [columns, setColumns] = useState(9);
    useEffect(() => {
        const list = listRef.current;
        if (!list)
            return;
        const observer = new ResizeObserver(() => setColumns(Math.max(1, Math.floor((list.clientWidth - 8) / 48))));
        observer.observe(list);
        return () => observer.disconnect();
    }, [listRef]);
    return columns;
}
function findEmoji(sections, name) {
    for (const section of sections) {
        const emoji = section.emoji.find((candidate) => candidate.name === name);
        if (emoji)
            return { emoji, section };
    }
    return undefined;
}
function toSearchKey(text) {
    return text.toLowerCase().replace(/^:/, '').replace(/:$/, '').replaceAll(/[ _]/g, '');
}
function emojiLabel(emoji) {
    return allNames(emoji).map((name) => `:${name}:`).join(' ');
}
function searchEmoji(sections, search, keywords) {
    const seen = new Set();
    const matches = [];
    for (const section of sections) {
        for (const emoji of section.emoji) {
            if (!search) {
                matches.push({ emoji, section, score: 0 });
                continue;
            }
            const key = emoji.value.replaceAll('\ufe0f', '');
            if (seen.has(key))
                continue;
            const byName = allNames(emoji).some((name) => toSearchKey(name).includes(search));
            if (!byName && (section.server || !keywords?.get(emoji.name)?.includes(search)))
                continue;
            seen.add(key);
            const name = emoji.name.toLowerCase();
            const whole = name.split('_').some((part) => part === search || part === search + 's');
            const score = 1 + 4 * Number(name === search) + 2 * Number(whole) + Number(name.startsWith(search));
            matches.push({ emoji, section, score: score * Math.max(1, (emoji.usageScore ?? 0) / 100) });
        }
    }
    if (!search)
        return matches;
    return matches.sort((a, b) => Number(Boolean(a.section.locked || a.emoji.locked)) - Number(Boolean(b.section.locked || b.emoji.locked)) || b.score - a.score || a.emoji.name.localeCompare(b.emoji.name));
}
function allNames({ name, otherNames = [] }) {
    return [name, ...otherNames];
}
/** The tone comes after the first character, also in emoji that are several characters joined together. */
function toSkinTone({ value, skinTones }, tone) {
    const modifier = SKIN_TONES.find(({ name }) => name === tone)?.modifier;
    if (!skinTones || !modifier)
        return value;
    const [first = '', ...rest] = value.split('\u200d');
    return [first.replaceAll('\ufe0f', '') + modifier, ...rest].join('\u200d');
}
/** Discord has almost 2,000 emoji, so pointing at one must not draw the others again. */
const EmojiPickerCell = memo(function EmojiPickerCell({ id, emoji, section, skinTone, selected, pulse, onPulse, hideLock, onInspect, onSelect }) {
    const inspect = () => onInspect({ emoji, section });
    return (_jsxs("button", { type: "button", id: id, role: "gridcell", tabIndex: selected ? 0 : -1, "data-discord-cell": emoji.name, "data-section": section.name, "data-discord-inspected": selected || undefined, "aria-label": `:${emoji.name}:`, onAnimationEnd: () => pulse && onPulse(undefined), className: cn('relative size-12 cursor-pointer rounded-[4px] p-1 outline-none focus-visible:ring-2 focus-visible:ring-dc-interactive-text-hover focus-visible:ring-inset', pulse && PICKER_PULSE, selected && 'bg-dc-interactive-background-selected dc-light:bg-dc-background-base-low dc-light:inset-ring dc-light:inset-ring-dc-border-subtle'), onMouseMove: inspect, onFocus: inspect, onClick: (event) => { event.stopPropagation(); onSelect(emoji, event); }, children: [_jsx(EmojiImage, { lazy: true, value: toSkinTone(emoji, skinTone), className: "block size-10" }), !hideLock && emoji.locked && _jsx("span", { className: "absolute inset-1 flex items-center justify-center rounded-[2px] bg-black/60 text-dc-icon-strong dc-light:bg-dc-primary-200/60", children: _jsx(Icon, { name: "lock", size: 16 }) })] }));
});
const SKIN_TONES = [
    { name: 'none', modifier: '', label: 'None' },
    { name: 'light', modifier: '\u{1f3fb}', label: 'Light skin tone' },
    { name: 'medium-light', modifier: '\u{1f3fc}', label: 'Medium-light skin tone' },
    { name: 'medium', modifier: '\u{1f3fd}', label: 'Medium skin tone' },
    { name: 'medium-dark', modifier: '\u{1f3fe}', label: 'Medium dark skin tone' },
    { name: 'dark', modifier: '\u{1f3ff}', label: 'Dark skin tone' },
];
const HAND = '👏';
export function EmojiPickerSkinTones({ defaultValue = 'none', defaultOpen = false, onSelect }) {
    const [value, setValue] = useState(defaultValue);
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const container = useRef(null);
    const trigger = useRef(null);
    useEffect(() => {
        const element = container.current;
        if (!isOpen || !element)
            return;
        const outside = (event) => {
            if (event.target instanceof Node && !element.contains(event.target))
                setIsOpen(false);
        };
        element.ownerDocument.addEventListener('mousedown', outside);
        return () => element.ownerDocument.removeEventListener('mousedown', outside);
    }, [isOpen]);
    const selected = SKIN_TONES.find(({ name }) => name === value) ?? SKIN_TONES[0];
    return (_jsxs("div", { ref: container, className: "relative shrink-0", onKeyDown: (event) => {
            if (!isOpen)
                return;
            if (event.key === 'Escape') {
                event.stopPropagation();
                setIsOpen(false);
                trigger.current?.focus();
            }
            else if (event.key === 'Tab')
                setIsOpen(false);
            else
                moveFocus(event, '[role="option"]');
        }, children: [_jsx("button", { ref: trigger, tabIndex: isOpen ? -1 : 0, type: "button", "aria-label": `Select emoji skin tone, ${selected.label}`, "aria-haspopup": "listbox", "aria-expanded": isOpen, className: "dc-focus-ring block cursor-pointer rounded-[4px] p-[7px]", onClick: () => {
                    flushSync(() => setIsOpen(true));
                    container.current?.querySelector('[role="option"]')?.focus({ preventScroll: true });
                }, children: _jsx(Emoji, { value: HAND + selected.modifier, className: "block size-6" }) }), isOpen && (_jsx("div", { role: "listbox", "aria-label": "Skin tones", className: "absolute -top-px -right-px flex flex-col overflow-hidden rounded-[4px] border border-dc-border-subtle bg-dc-background-surface-higher motion-safe:animate-[dc-picker-tones_125ms_linear]", children: [selected, ...SKIN_TONES.filter((tone) => tone !== selected)].map((tone, index) => (_jsx("button", { type: "button", role: "option", "aria-label": tone.label, "aria-selected": tone === selected, className: cn('dc-focus-ring shrink-0 cursor-pointer p-[7px] transition-colors duration-100 hover:bg-dc-interactive-background-hover', index > 0 && 'motion-safe:animate-[dc-picker-tone_125ms_ease-out_backwards]'), style: { animationDelay: `${index * 20}ms` }, onClick: () => {
                        setValue(tone.name);
                        onSelect?.(tone.name);
                        setIsOpen(false);
                    }, children: _jsx(Emoji, { value: HAND + tone.modifier, className: "block size-6" }) }, tone.name))) }))] }));
}
