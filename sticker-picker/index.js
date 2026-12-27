'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { cn } from '../utils.js';
import { EXPRESSION_PICKER_LOCKED_CLASS, PICKER_PULSE, pickerCellId, pickerGridTarget, pickerSectionInView, ExpressionPickerHeading, ExpressionPickerInspector, ExpressionPickerLockedDivider, ExpressionPickerNitroBar, ExpressionPickerRail, ExpressionPickerRailItem, ExpressionPickerRailSeparator } from '../expression-picker/index.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { SearchBar } from '../search-bar/index.js';
import { TextButton } from '../text-button/index.js';
import omgImage from '../assets/stickers/cheerful-choco/omg.js';
import nodImage from '../assets/stickers/hammy-ham/nod.js';
import stayingCoolImage from '../assets/stickers/sassy-peach/staying-cool.js';
import susImage from '../assets/stickers/smug-shiba/sus.js';
export { STICKER_PICKER_PACKS } from './sticker-picker-packs.js';
const SUGGESTIONS = ['laugh', 'wave', 'yes', 'dance', 'sad', 'no', 'hi', 'bye', 'cry', 'ok'];
const ADD_LABEL = 'Upload a sticker to this server';
const CELL_CLASS = 'relative size-[98px] cursor-pointer rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-dc-interactive-text-hover focus-visible:ring-inset';
/** Fills an ExpressionPicker. */
export function StickerPicker({ sections, defaultQuery = '', defaultCollapsed = [], defaultInspected, onSelect, onToggleFavorite, onAddSticker, onBoost, onNitroClick, className }) {
    const [query, setQuery] = useState(defaultQuery);
    const [collapsed, setCollapsed] = useState(defaultCollapsed);
    const [selectedSection, setSelectedSection] = useState(sections[0]?.name);
    const [heading, setHeading] = useState(sections[0]?.name);
    const [pointed, setPointed] = useState(() => findSticker(sections, defaultInspected));
    const listId = useId();
    const listRef = useRef(null);
    const search = query.trim().toLowerCase();
    const [adding, setAdding] = useState();
    const [pulse, setPulse] = useState();
    const firstPack = sections.findIndex((item) => !item.icon && !item.server);
    const showShortcut = sections.filter((item) => item.server && item.stickers.length > 0).length >= 7 && firstPack >= 0;
    const sources = useMemo(() => {
        const byImage = new Map();
        for (const section of sections) {
            if (!section.icon)
                for (const sticker of section.stickers)
                    byImage.set(sticker.src, section);
        }
        return byImage;
    }, [sections]);
    const results = useMemo(() => searchStickers(sections, search, sources), [sections, search, sources]);
    const unlockedCount = results.filter(({ section, sticker }) => !section.locked && !sticker.locked).length;
    const visible = search ? results.filter(({ section, sticker }) => !collapsed.includes(LOCKED_RESULTS) || !(section.locked || sticker.locked)) : results.filter(({ section }) => !collapsed.includes(section.name));
    const inspected = visible.find(({ sticker, section }) => sticker === pointed?.sticker && section === pointed.section) ?? visible[0];
    const activeId = adding ? pickerCellId(listId, adding.name) : inspected && pickerCellId(listId, inspected.section.name, inspected.sticker.name);
    const source = inspected?.section.icon ? sources.get(inspected.sticker.src) : inspected?.section;
    const server = inspected?.sticker.packImage ? undefined : inspected?.sticker.source ?? source?.server;
    function find(text) {
        setQuery(text);
        setPointed(undefined);
        setAdding(undefined);
        if (listRef.current)
            listRef.current.scrollTop = 0;
        setSelectedSection(sections[0]?.name);
        setHeading(sections[0]?.name);
    }
    function toggle(name) {
        setAdding(undefined);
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
    function inspect(section, sticker) {
        if (!search)
            setSelectedSection(section.name);
        setAdding(sticker ? undefined : section);
        setPointed(sticker ? { sticker, section } : undefined);
    }
    function activate(section, sticker, event) {
        if (event.altKey && !sticker.locked && !section.locked) {
            if (!sticker.favorite)
                setPulse(sticker);
            onToggleFavorite?.(sticker);
        }
        else
            onSelect?.(sticker);
    }
    function navigate(event) {
        const target = pickerGridTarget(event, listRef.current);
        if (!target)
            return;
        const section = sections.find((item) => item.name === target.dataset.section);
        if (!section)
            return;
        const sticker = section.stickers.find((item) => item.name === target.dataset.discordCell);
        if (event.key !== 'Enter')
            inspect(section, sticker);
        else if (sticker)
            activate(section, sticker, event);
        else
            onAddSticker?.();
    }
    function cell(sticker, section) {
        const isInspected = !adding && inspected?.sticker === sticker && inspected.section === section;
        const locked = !search && !section.locked && sticker.locked;
        return (_jsxs("button", { type: "button", id: pickerCellId(listId, section.name, sticker.name), role: "gridcell", tabIndex: isInspected ? 0 : -1, "aria-label": sticker.name, "data-discord-cell": sticker.name, "data-section": section.name, "data-discord-inspected": isInspected || undefined, className: cn(CELL_CLASS, 'isolate p-px', pulse === sticker && PICKER_PULSE), onMouseMove: () => inspect(section, sticker), onFocus: () => inspect(section, sticker), onClick: (event) => activate(section, sticker, event), onAnimationEnd: () => pulse === sticker && setPulse(undefined), children: [isInspected && _jsx("span", { className: "absolute inset-0 -z-1 bg-dc-interactive-background-selected mask-(image:--dc-image-sticker-mask) mask-size-[100%_100%]" }), _jsx("img", { loading: "lazy", className: cn('size-24 object-contain', locked && 'brightness-40 dc-light:opacity-40 dc-light:brightness-100'), src: sticker.src, alt: "" }), locked && _jsx("span", { className: "absolute inset-0 flex items-center justify-center text-dc-icon-strong", children: _jsx(Icon, { name: "lock", size: 16 }) })] }, `${section.name} ${sticker.name}`));
    }
    const empty = sections.every(({ stickers }) => stickers.length === 0);
    const searchBar = (_jsx("div", { className: "col-span-2 border-b border-dc-border-subtle px-4 pb-3", children: _jsx(SearchBar, { "aria-label": "Find the perfect sticker", role: "combobox", "aria-haspopup": "grid", "aria-autocomplete": "list", "aria-controls": empty ? undefined : listId, "aria-expanded": !empty, "aria-activedescendant": activeId, onKeyDown: navigate, placeholder: pointed?.sticker.name ?? 'Find the perfect sticker', value: query, onChange: (event) => find(event.currentTarget.value) }) }));
    if (empty) {
        return (_jsxs("div", { className: cn('grid h-full grid-rows-[auto_minmax(0,1fr)] font-dc text-dc-text', className), children: [searchBar, _jsx(StickerPickerOffer, { onClick: onNitroClick })] }));
    }
    return (_jsxs("div", { className: cn('grid h-full grid-cols-[48px_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] font-dc text-dc-text', className), children: [searchBar, _jsx(ExpressionPickerRail, { className: "row-span-2", shortcut: showShortcut ? { index: firstPack, label: 'Scroll to sticker packs', icon: 'sticker', onClick: () => open(sections[firstPack].name) } : undefined, children: sections.map((section, index) => (_jsxs("div", { children: [!section.server && sections[index - 1]?.server && _jsx(ExpressionPickerRailSeparator, {}), _jsx(ExpressionPickerRailItem, { className: cn(section.icon && 'hover:bg-dc-background-base-low hover:text-dc-interactive-text', section.icon && sections[index + 1]?.icon && 'mb-0.5'), label: section.name, icon: section.icon, server: section.server, locked: section.locked, image: packImage(section), selected: !search && section.name === selectedSection, onClick: () => open(section.name) })] }, section.name))) }), _jsxs("div", { className: "relative min-h-0 overflow-hidden", children: [_jsxs("div", { id: listId, role: "grid", ref: listRef, onKeyDown: navigate, onScroll: ({ currentTarget }) => {
                            if (search)
                                return;
                            setSelectedSection(pickerSectionInView(currentTarget, 20) ?? sections[0]?.name);
                            setHeading(pickerSectionInView(currentTarget, 0) ?? sections[0]?.name);
                        }, className: "dc-scrollbar-thin h-full overflow-y-auto pl-2", children: [search && unlockedCount > 0 && _jsx(StickerPickerGrid, { className: "pt-2", children: results.slice(0, unlockedCount).map(({ sticker, section }) => cell(sticker, section)) }), search && results.length > unlockedCount && (_jsxs(_Fragment, { children: [unlockedCount > 0 && _jsx(ExpressionPickerLockedDivider, { className: "-ml-2" }), _jsxs("section", { "aria-label": "Available with Nitro", className: cn('-ml-2 pl-2', EXPRESSION_PICKER_LOCKED_CLASS), children: [_jsx(ExpressionPickerHeading, { className: "-ml-2 bg-transparent", icon: "nitro-wheel", collapsed: collapsed.includes(LOCKED_RESULTS), onClick: () => toggle(LOCKED_RESULTS), children: "Available with Nitro" }), !collapsed.includes(LOCKED_RESULTS) && _jsx(StickerPickerGrid, { children: results.slice(unlockedCount).map(({ sticker, section }) => cell(sticker, section)) })] })] })), search && results.length === 0 && (_jsxs("div", { className: "flex h-full flex-col items-center justify-center text-center text-[14px]/[18px] font-medium text-dc-primary-400 dc-light:text-[#99aab5]", children: ["Try searching for another term or select one below", _jsx("div", { className: "max-w-[250px] pt-4", children: SUGGESTIONS.map((word) => _jsx("button", { type: "button", className: "dc-focus-ring mx-1 mb-2 cursor-pointer rounded-[8px] bg-dc-background-surface-high px-2 py-1 text-[14px]/[18px] font-normal text-dc-text", onClick: () => find(word), children: word }, word)) })] })), !search && sections.map((section, index) => {
                                const isCollapsed = collapsed.includes(section.name);
                                const isNextLocked = sections[index + 1]?.locked;
                                return (_jsxs("section", { "aria-label": section.name, className: cn(section.locked && ['-ml-2 flow-root pl-2', EXPRESSION_PICKER_LOCKED_CLASS], section.locked && !isNextLocked && 'mb-4'), children: [_jsx(ExpressionPickerHeading, { className: cn('-ml-2', section.locked && ['mb-4', section.name !== heading && 'bg-transparent']), icon: section.icon, server: section.server, image: packImage(section), collapsed: isCollapsed, onClick: () => toggle(section.name), children: section.name }), !isCollapsed && isEmpty(section) && (_jsxs("div", { className: "mr-1 ml-1 flex h-[54px] items-center overflow-hidden rounded-[4px] bg-dc-background-base-lowest py-2 pr-3 pl-2 text-dc-interactive-text", children: [_jsx(Icon, { name: section.needsBoosts ? 'boost-tier2-simple' : 'sticker', size: section.needsBoosts ? 24 : 20, className: "mr-2 w-6 shrink-0" }), _jsx("span", { className: "flex-1 text-[14px]/[18px]", children: section.needsBoosts ? 'Upload 15+ custom stickers with Server Boosting.' : 'Your server is waiting for you to upload some stickers!' }), _jsx(TextButton, { onClick: section.needsBoosts ? onBoost : onAddSticker, children: section.needsBoosts ? 'Purchase Boosts' : 'Manage Stickers' })] })), !isCollapsed && !isEmpty(section) && (_jsxs(StickerPickerGrid, { children: [section.stickers.map((sticker) => cell(sticker, section)), section.canAdd && (_jsxs("button", { type: "button", id: pickerCellId(listId, section.name), role: "gridcell", tabIndex: adding === section ? 0 : -1, "aria-label": ADD_LABEL, "data-discord-cell": "", "data-section": section.name, "data-discord-inspected": adding === section || undefined, className: cn(CELL_CLASS, 'flex flex-col items-center justify-evenly rounded-[8px] bg-dc-background-base-low hover:bg-dc-background-mod-normal', adding === section && 'bg-dc-background-mod-normal'), onClick: onAddSticker, onMouseMove: () => inspect(section), onFocus: () => inspect(section), children: [_jsx("span", { className: "flex size-9 items-center justify-center rounded-full bg-[linear-gradient(90deg,var(--dc-guild-boosting-blue),var(--dc-guild-boosting-purple))] text-white", children: _jsx(Icon, { name: "plus-small", size: 18 }) }), _jsx("span", { className: "text-[12px]/[16px] text-dc-interactive-text-active", children: "Add Sticker" })] }))] })), !section.locked && isNextLocked && _jsx(ExpressionPickerLockedDivider, { className: "-ml-2" }), section.locked && !isNextLocked && _jsx("hr", { className: "mt-4 -ml-2 border-dc-border-normal" })] }, section.name));
                            })] }), _jsxs(ExpressionPickerNitroBar, { listRef: listRef, locked: search ? [] : sections.map(({ locked }) => locked), onClick: onNitroClick, children: ["Unlock every sticker with ", _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: onNitroClick, children: "Nitro" })] })] }), adding ? (_jsx(ExpressionPickerInspector, { title: ADD_LABEL, server: adding.server, children: _jsx("span", { className: "flex size-7 items-center justify-center rounded-full bg-[linear-gradient(90deg,var(--dc-guild-boosting-blue),var(--dc-guild-boosting-purple))] text-white", children: _jsx(Icon, { name: "plus-small", size: 18 }) }) })) : inspected && (_jsx(ExpressionPickerInspector, { title: inspected.sticker.name, source: inspected.sticker.source?.name ?? source?.server?.name ?? source?.name, server: server, image: inspected.sticker.packImage ?? (source && packImage(source)), children: _jsx("img", { className: "size-7 object-contain", src: inspected.sticker.src, alt: "" }) }))] }));
}
/** The key of the locked results in the list of closed sections. No section can have it as a name. */
const LOCKED_RESULTS = '\0locked';
function isEmpty({ canAdd, needsBoosts, stickers }) {
    return stickers.length === 0 && Boolean(canAdd || needsBoosts);
}
const OFFERED_STICKERS = [omgImage, nodImage, susImage, stayingCoolImage];
function StickerPickerOffer({ onClick }) {
    return (_jsxs("div", { className: "col-span-2 mx-5 flex flex-col items-center justify-center text-center", children: [_jsx("h2", { className: "mt-4 mb-2 text-[24px]/[32px] font-semibold text-dc-text-strong", children: "Choose from 300 stickers with Nitro" }), _jsx("p", { className: "mb-3 text-[16px]/[20px]", children: "Subscribe to add personality to your conversations." }), _jsx("div", { className: "mb-5 flex gap-1", children: OFFERED_STICKERS.map((image) => _jsx("img", { className: "size-20 object-contain", src: image, alt: "" }, image)) }), _jsx(Button, { variant: "expressive", icon: "nitro-wheel", onClick: onClick, children: "Subscribe" })] }));
}
function StickerPickerGrid({ className, children }) {
    return _jsx("div", { role: "row", className: cn('grid grid-cols-[repeat(auto-fill,98px)] justify-between gap-y-3 pr-2 pb-3', className), children: children });
}
function packImage({ icon, server, image, stickers }) {
    return icon || server ? undefined : (image ?? stickers[0]?.src);
}
function searchStickers(sections, query, sources) {
    const score = (text) => {
        const name = text.toLowerCase();
        return name === query ? 10 : name.startsWith(query) ? 7 : name.includes(query) ? 5 : 0;
    };
    const seen = new Set();
    const matches = [];
    for (const section of sections) {
        for (const sticker of section.stickers) {
            if (!query) {
                matches.push({ sticker, section, score: 0 });
                continue;
            }
            if (seen.has(sticker.src))
                continue;
            const source = section.icon ? sources.get(sticker.src) : section;
            const sourceName = sticker.source?.name ?? source?.server?.name ?? source?.name;
            const rank = Math.max(11 * score(sticker.name), sourceName ? 8 * score(sourceName) : 0);
            if (!rank)
                continue;
            seen.add(sticker.src);
            matches.push({ sticker, section, score: rank * (sticker.usageScore ?? 100) / 100 });
        }
    }
    if (!query)
        return matches;
    return matches.sort((a, b) => Number(Boolean(a.section.locked || a.sticker.locked)) - Number(Boolean(b.section.locked || b.sticker.locked)) || b.score - a.score);
}
function findSticker(sections, name) {
    for (const section of sections) {
        const sticker = section.stickers.find((candidate) => candidate.name === name);
        if (sticker)
            return { sticker, section };
    }
    return undefined;
}
