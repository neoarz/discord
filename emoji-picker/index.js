'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { memo, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Emoji, EMOJI_SECTIONS } from '../emoji/index.js';
import { EXPRESSION_PICKER_LOCKED_CLASS, ExpressionPickerHeading, ExpressionPickerInspector, ExpressionPickerLockedDivider, ExpressionPickerNitroBar, ExpressionPickerRail, ExpressionPickerRailItem, ExpressionPickerRailSeparator } from '../expression-picker/index.js';
import { Icon } from '../icon/index.js';
import { SearchBar } from '../search-bar/index.js';
import { Tooltip } from '../tooltip/index.js';
export { EMOJI_PICKER_SECTIONS } from './emoji-picker-sections.js';
const LONG_RAIL = 7;
const FIRST_OWN_SECTION = EMOJI_SECTIONS[0]?.name ?? '';
export function EmojiPicker({ sections, type = 'chat', defaultQuery = '', defaultSkinTone, defaultSkinTonesOpen, defaultCollapsed = [], defaultInspected, className, superReaction = false, onSelect, onSuperReactionChange, onAddEmoji, onNitroClick }) {
    const [query, setQuery] = useState(defaultQuery);
    const [collapsed, setCollapsed] = useState(defaultCollapsed);
    const [selectedSection, setSelectedSection] = useState(sections[0]?.name);
    const [skinTone, setSkinTone] = useState(defaultSkinTone ?? 'none');
    const [pointed, setPointed] = useState(() => findEmoji(sections, defaultInspected));
    const [expanded, setExpanded] = useState([]);
    const listRef = useRef(null);
    const columns = useColumns(listRef);
    const search = toSearchKey(query);
    const keywords = useKeywords(search !== '');
    const everything = sections.flatMap((section) => section.emoji.map((emoji) => ({ emoji, section, byName: allNames(emoji).some((name) => toSearchKey(name).includes(search)) })));
    // An emoji whose name fits comes before one that only has a fitting keyword.
    const found = [...everything.filter(({ byName }) => byName), ...everything.filter(({ emoji, section, byName }) => !byName && !section.server && keywords?.get(emoji.name)?.includes(search))];
    const results = [...found.filter(({ emoji }) => !emoji.locked), ...found.filter(({ emoji }) => emoji.locked)];
    const inspected = results.find(({ emoji, section }) => emoji === pointed?.emoji && section === pointed.section) ?? results[0];
    const unlockedCount = found.filter(({ emoji }) => !emoji.locked).length;
    const hasServers = sections.some(({ server }) => server);
    const firstOwnSection = sections.findIndex(({ name }) => name === FIRST_OWN_SECTION);
    function find(text) {
        setQuery(text);
        setPointed(undefined);
    }
    function toggle(name) {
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
    function cell(emoji, section) {
        return _jsx(EmojiPickerCell, { emoji: emoji, section: section, skinTone: skinTone, selected: inspected?.emoji === emoji && inspected.section === section, onInspect: setPointed, onSelect: onSelect }, `${section.name} ${emoji.name}`);
    }
    /** A locked server ends with a button in its last cell, in the third row or after all of its emoji. */
    function cells(section) {
        const limit = 3 * columns;
        if (!section.locked || !section.server || section.emoji.length <= limit)
            return section.emoji.map((emoji) => cell(emoji, section));
        const isExpanded = expanded.includes(section.name);
        return (_jsxs(_Fragment, { children: [(isExpanded ? section.emoji : section.emoji.slice(0, limit - 1)).map((emoji) => cell(emoji, section)), _jsx("button", { type: "button", "aria-label": isExpanded ? 'View less emoji' : 'View all server emoji', className: "group/more size-12 cursor-pointer rounded-full p-1 text-white outline-none focus-visible:ring-2 focus-visible:ring-dc-interactive-text-hover focus-visible:ring-inset dc-light:text-[#060607]", onClick: () => setExpanded(isExpanded ? expanded.filter((name) => name !== section.name) : [...expanded, section.name]), children: _jsxs("svg", { viewBox: "0 0 32 32", className: "size-10", "aria-hidden": true, children: [_jsx("rect", { x: "0.5", y: "0.5", width: "31", height: "31", rx: "15.5", fill: "currentColor", stroke: "currentColor", strokeOpacity: "0.15", className: "fill-transparent group-hover/more:fill-current/10 group-focus-visible/more:fill-current/10" }), _jsx("path", { fill: "currentColor", transform: isExpanded ? 'rotate(180 16 16)' : undefined, d: "M10.1953 13.5286C10.4556 13.2682 10.8777 13.2682 11.1381 13.5286L16 18.3905L20.8619 13.5286C21.1223 13.2682 21.5444 13.2682 21.8047 13.5286C22.0651 13.7889 22.0651 14.211 21.8047 14.4714L16.4714 19.8047C16.2111 20.0651 15.7889 20.0651 15.5286 19.8047L10.1953 14.4714C9.93491 14.211 9.93491 13.7889 10.1953 13.5286Z" })] }) })] }));
    }
    return (_jsxs("div", { className: cn('relative grid grid-cols-[48px_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] font-dc text-dc-text', type === 'chat' ? 'h-full' : 'h-[440px] w-[498px] overflow-hidden rounded-[8px] bg-dc-background-surface-high', type === 'reaction' && (superReaction ? 'shadow-[0_0_0_2px_var(--dc-background-brand),0_0_100px_color-mix(in_srgb,var(--dc-background-brand)_50%,transparent)]' : 'shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]'), className), children: [_jsxs("div", { className: cn('relative z-2 col-span-2 flex items-center gap-3 border-b border-dc-border-subtle px-4 pb-3', type === 'reaction' && 'pt-4'), children: [_jsx(SearchBar, { "aria-label": "Search emoji", placeholder: type === 'chat' ? 'Find the perfect emoji' : `Find the perfect ${superReaction ? 'Super Reaction' : 'reaction'}`, value: query, onChange: (event) => find(event.currentTarget.value) }), type === 'reaction' && (_jsx(Tooltip, { label: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(Icon, { name: "nitro-wheel", size: 20 }), superReaction ? 'Super Reactions enabled' : 'Enable Super Reactions'] }), children: _jsx("button", { type: "button", "aria-label": "Super Reactions", "aria-pressed": superReaction, className: "shrink-0 cursor-pointer rounded-[16px] bg-dc-background-base-lowest p-1.5 text-dc-text outline-none transition-[background-color] duration-250 ease-out focus-visible:shadow-[0_0_8px_var(--dc-brand-500)] aria-pressed:bg-dc-brand-500 aria-pressed:text-white", onClick: () => onSuperReactionChange?.(!superReaction), children: _jsx(Icon, { name: "super-reaction", size: 20, className: cn('transition-[rotate] duration-500 motion-reduce:transition-none', superReaction && 'rotate-360') }) }) })), _jsx(EmojiPickerSkinTones, { defaultValue: defaultSkinTone, defaultOpen: defaultSkinTonesOpen, onSelect: setSkinTone }), type === 'chat' && _jsx(Button, { variant: "secondary", size: "sm", className: "h-10", onClick: onAddEmoji, children: "Add Emoji" })] }), _jsxs(ExpressionPickerRail, { className: "row-span-2", children: [sections.map(({ name, icon, server, locked }, index) => (_jsxs("div", { children: [hasServers && !server && sections[index - 1]?.server && _jsx(ExpressionPickerRailSeparator, {}), _jsx(ExpressionPickerRailItem, { label: name, icon: icon, server: server, locked: locked, selected: !search && name === selectedSection, className: cn(!server && index > 0 && 'mb-0.5'), onClick: () => open(name) })] }, name))), firstOwnSection >= LONG_RAIL && (_jsx("button", { type: "button", "aria-label": "Scroll to Unicode emoji", className: "dc-focus-ring sticky bottom-0 -mx-2 flex h-12 w-12 cursor-pointer items-center justify-center border-t border-dc-border-normal bg-dc-background-base-lower text-dc-interactive-text hover:text-dc-interactive-text-hover", onClick: () => open(FIRST_OWN_SECTION), children: _jsx(Icon, { name: "reaction", size: 24 }) }))] }), _jsxs("div", { className: "relative min-h-0 overflow-hidden", children: [_jsxs("div", { ref: listRef, className: "dc-scrollbar-thin h-full overflow-y-auto pb-2", children: [search && unlockedCount > 0 && _jsx("div", { className: "flex flex-wrap pt-2 pl-2", children: results.slice(0, unlockedCount).map(({ emoji, section }) => cell(emoji, section)) }), search && results.length > unlockedCount && (_jsxs(_Fragment, { children: [unlockedCount > 0 && _jsx(ExpressionPickerLockedDivider, {}), _jsxs("section", { "aria-label": "Available with Nitro", className: EXPRESSION_PICKER_LOCKED_CLASS, children: [_jsx(ExpressionPickerHeading, { className: "bg-transparent", icon: "nitro-wheel", collapsed: collapsed.includes(LOCKED_RESULTS), onClick: () => toggle(LOCKED_RESULTS), children: "Available with Nitro" }), !collapsed.includes(LOCKED_RESULTS) && _jsx("div", { className: "flex flex-wrap pl-2", children: results.slice(unlockedCount).map(({ emoji, section }) => cell(emoji, section)) })] })] })), search && results.length === 0 && _jsx("p", { className: "flex h-full items-center justify-center text-center text-[16px]/[20px] text-dc-text-muted", children: "No emoji match your search" }), !search && sections.map((section, index) => {
                                const isCollapsed = collapsed.includes(section.name);
                                const isNextLocked = sections[index + 1]?.locked;
                                const isBeforeLocked = !section.locked && isNextLocked;
                                const isLastLocked = section.locked && !isNextLocked;
                                return (_jsxs("section", { "aria-label": section.name, className: cn(!isCollapsed && !isBeforeLocked && !isLastLocked && 'pb-3 last:pb-0', section.locked && EXPRESSION_PICKER_LOCKED_CLASS), children: [_jsx(ExpressionPickerHeading, { className: cn(section.locked && (section.name === selectedSection ? 'bg-dc-background-base-lower' : 'bg-transparent')), icon: section.icon, server: section.server, collapsed: isCollapsed, onClick: () => toggle(section.name), children: section.name }), !isCollapsed && _jsx("div", { className: "flex flex-wrap pl-2", children: cells(section) }), isBeforeLocked && _jsx(ExpressionPickerLockedDivider, {}), isLastLocked && _jsx("hr", { className: "my-4 border-dc-border-normal" })] }, section.name));
                            })] }), _jsxs(ExpressionPickerNitroBar, { listRef: listRef, locked: search ? [] : sections.map(({ locked }) => locked), onClick: onNitroClick, children: ["Unlock every emoji with ", _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: onNitroClick, children: "Nitro" })] })] }), inspected && (_jsx(ExpressionPickerInspector, { title: allNames(inspected.emoji).map((name) => `:${name}:`).join(' '), source: inspected.section.server?.name, server: inspected.section.server, favorite: inspected.emoji.favorite, tag: inspected.emoji.tag, children: _jsx(Emoji, { value: toSkinTone(inspected.emoji, skinTone), className: "block size-7" }) }))] }));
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
    return text.toLowerCase().replaceAll(/[ _]/g, '');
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
const EmojiPickerCell = memo(function EmojiPickerCell({ emoji, section, skinTone, selected, onInspect, onSelect }) {
    const inspect = () => onInspect({ emoji, section });
    return (_jsxs("button", { type: "button", "aria-label": `:${emoji.name}:`, className: cn('relative size-12 cursor-pointer rounded-[4px] p-1 outline-none focus-visible:ring-2 focus-visible:ring-dc-interactive-text-hover focus-visible:ring-inset', selected && 'bg-dc-interactive-background-selected dc-light:bg-dc-background-base-low dc-light:inset-ring dc-light:inset-ring-dc-border-subtle'), onMouseMove: inspect, onFocus: inspect, onClick: () => onSelect?.(emoji, toSkinTone(emoji, skinTone)), children: [_jsx(Emoji, { lazy: true, value: toSkinTone(emoji, skinTone), className: "block size-10" }), emoji.locked && _jsx("span", { className: "absolute inset-1 flex items-center justify-center rounded-[2px] bg-black/60 text-dc-icon-strong dc-light:bg-dc-primary-200/60", children: _jsx(Icon, { name: "lock", size: 16 }) })] }));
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
    const selected = SKIN_TONES.find(({ name }) => name === value) ?? SKIN_TONES[0];
    return (_jsxs("div", { className: "relative shrink-0", onKeyDown: (event) => event.key === 'Escape' && setIsOpen(false), children: [_jsx("button", { type: "button", "aria-label": `Select emoji skin tone, ${selected.label}`, "aria-haspopup": "listbox", "aria-expanded": isOpen, className: "dc-focus-ring block cursor-pointer rounded-[4px] p-[7px]", onClick: () => setIsOpen(true), children: _jsx(Emoji, { value: HAND + selected.modifier, className: "block size-6" }) }), isOpen && (_jsx("div", { role: "listbox", "aria-label": "Skin tones", className: "absolute -top-px -right-px flex flex-col overflow-hidden rounded-[4px] border border-dc-border-subtle bg-dc-background-surface-higher", children: [selected, ...SKIN_TONES.filter((tone) => tone !== selected)].map((tone) => (_jsx("button", { type: "button", role: "option", "aria-label": tone.label, "aria-selected": tone === selected, className: "dc-focus-ring cursor-pointer p-[7px] transition-colors duration-100 hover:bg-dc-interactive-background-hover", onClick: () => {
                        setValue(tone.name);
                        onSelect?.(tone.name);
                        setIsOpen(false);
                    }, children: _jsx(Emoji, { value: HAND + tone.modifier, className: "block size-6" }) }, tone.name))) }))] }));
}
