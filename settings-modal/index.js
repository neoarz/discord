'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Avatar } from '../avatar/index.js';
import { Icon } from '../icon/index.js';
import { SearchBar } from '../search-bar/index.js';
import { SettingsRowBadge } from '../settings-row/index.js';
import { Tooltip } from '../tooltip/index.js';
const CATEGORY_GAP = 24;
const ITEM_GAP = 8;
/** Scrolls only the page, never the document around the modal. The attributes come from SettingsCategory and SettingsPanel. */
function showCategory(modal, title, behavior) {
    const scroller = modal.querySelector('[data-settings-scroller]');
    const category = [...modal.querySelectorAll('[data-settings-category]')].find((element) => element.getAttribute('data-settings-category') === title);
    if (!scroller || !category)
        return;
    scroller.scrollBy({ top: category.getBoundingClientRect().top - scroller.getBoundingClientRect().top - CATEGORY_GAP, behavior });
}
export function SettingsModal({ user, sections, selected, defaultSubItem, defaultQuery, onSelect, scrolled, version, appVersion, onFooterAction, className, children, ...props }) {
    const ref = useRef(null);
    useLayoutEffect(() => {
        if (ref.current && defaultSubItem)
            showCategory(ref.current, defaultSubItem, 'instant');
    }, [selected, defaultSubItem]);
    return (_jsxs("div", { ref: ref, role: "dialog", "aria-label": selected, className: cn('flex h-full max-h-full w-full max-w-[1400px] overflow-hidden rounded-[12px] border border-dc-border-subtle bg-dc-background-base-lower font-dc text-dc-text shadow-dc-high [@media(max-width:1080px)]:relative [@media(max-width:1080px)]:overflow-y-auto [@media(max-width:1080px)]:rounded-none [@media(max-width:1080px)]:border-0 [@media(max-width:1080px)]:pt-[33px] [@media(max-width:1080px)]:before:absolute [@media(max-width:1080px)]:before:inset-x-0 [@media(max-width:1080px)]:before:top-8 [@media(max-width:1080px)]:before:border-t [@media(max-width:1080px)]:before:border-dc-border-muted', className), ...props, children: [_jsx(SettingsModalSidebar, { user: user, sections: sections, selected: selected, defaultSubItem: defaultSubItem, defaultQuery: defaultQuery, onSelect: onSelect, scrolled: scrolled, version: version, appVersion: appVersion, onFooterAction: onFooterAction }), children] }));
}
function subItemLabel(item) {
    return typeof item === 'string' ? item : item.label;
}
function matches(item, query) {
    return [item.label, ...(item.subItems ?? []).map(subItemLabel)].some((text) => text.toLowerCase().includes(query.trim().toLowerCase()));
}
export function SettingsModalSidebar({ user, sections, selected, defaultSubItem, defaultQuery = '', onSelect, scrolled, version, appVersion, onFooterAction }) {
    const [query, setQuery] = useState(defaultQuery);
    const [isScrolled, setIsScrolled] = useState(false);
    const listRef = useRef(null);
    useLayoutEffect(() => {
        const list = listRef.current;
        const page = list?.querySelector('[aria-current="page"]')?.parentElement;
        if (!list || !page)
            return;
        const hidden = page.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom + ITEM_GAP;
        if (hidden > 0)
            list.scrollTop += hidden;
    }, [selected]);
    const found = sections.map((section) => ({ ...section, items: section.items.filter((item) => matches(item, query)) })).filter(({ items }) => items.length > 0);
    return (_jsxs("aside", { "aria-label": "Settings sidebar", className: "flex flex-[0_0_253px] flex-col border-r border-dc-border-muted bg-dc-background-base-lower pt-4 pl-3", children: [_jsxs("div", { className: "relative pr-4 pl-1", children: [_jsx(SettingsModalProfile, { user: user, selected: selected === 'Profiles', onClick: () => onSelect?.('Profiles') }), _jsx(SearchBar, { value: query, onChange: ({ currentTarget }) => setQuery(currentTarget.value) }), found.length === 0 && (_jsxs("div", { className: "flex flex-col items-center gap-1 py-6 text-[14px]/[18px]", children: [_jsx("p", { className: "font-semibold text-dc-text-strong", children: "No search results found" }), _jsx("p", { className: "text-dc-text-subtle", children: "We tried, but came up empty." })] })), _jsx("div", { className: cn('pointer-events-none absolute top-full right-4 left-0 z-1 h-10 bg-linear-to-b from-dc-background-base-lower to-transparent opacity-0 transition-opacity duration-200 ease-out', (scrolled || isScrolled) && 'opacity-100') })] }), _jsx("nav", { "aria-label": "Settings pages", className: "flex min-h-0 flex-1 flex-col", children: _jsxs("div", { ref: listRef, className: "dc-scrollbar-thin dc-scrollbar-fade mr-1 flex min-h-0 flex-col gap-6 overflow-y-auto [scrollbar-gutter:stable] pt-3 pr-1 pb-4 pl-1", onScroll: ({ currentTarget }) => setIsScrolled(currentTarget.scrollTop > 12), children: [_jsx("ul", { className: "flex flex-col gap-2", children: found.map(({ title, showTitle = true, items }) => (_jsxs("li", { className: "flex flex-col gap-1 border-b border-dc-border-subtle pb-2 last:border-b-0", children: [_jsx("h3", { className: showTitle ? 'mx-2 mt-2 mb-1 text-[14px]/[18px] font-medium text-dc-text-muted' : 'sr-only', children: title }), _jsx("ul", { className: "flex flex-col gap-1", children: items.map((item) => (_jsx(SettingsModalSidebarItem, { ...item, selected: item.label === selected, onClick: () => onSelect?.(item.label), children: item.label === selected && item.subItems && _jsx(SettingsModalSubnav, { items: item.subItems, defaultSelected: defaultSubItem }) }, item.label))) })] }, title))) }), _jsx(SettingsModalSidebarFooter, { version: version, appVersion: appVersion, onFooterAction: onFooterAction })] }) })] }));
}
const ITEM_CLASS = 'flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] p-2 text-left text-[16px]/[20px] dc-focus-ring';
const SELECTED_CLASS = 'bg-dc-background-mod-normal text-dc-text-strong transition-[background-color] duration-300';
const REST_CLASS = 'text-dc-text-muted hover:bg-dc-background-mod-muted hover:text-dc-text-strong data-discord-hovered:bg-dc-background-mod-muted data-discord-hovered:text-dc-text-strong';
export function SettingsModalProfile({ user, selected, onClick }) {
    return (_jsx("div", { className: "pb-2", children: _jsxs("button", { type: "button", "aria-current": selected ? 'page' : undefined, className: cn(ITEM_CLASS, 'max-w-[236px] justify-start', selected ? SELECTED_CLASS : REST_CLASS), onClick: onClick, children: [_jsx(Avatar, { src: user.avatar, size: 48, decoration: user.decoration }), _jsxs("span", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: [_jsx("span", { className: "truncate font-medium text-dc-text-strong", children: user.name }), _jsxs("span", { className: "flex items-center gap-1 text-[14px]/[18px]", children: [_jsx("span", { className: "truncate", children: "Edit Profiles" }), _jsx(Icon, { name: "pencil", size: 12, className: "shrink-0" })] })] })] }) }));
}
export function SettingsModalSidebarItem({ label, icon, variant, badge, selected, hovered, onClick, children }) {
    const isDanger = variant === 'danger';
    return (_jsxs("li", { children: [_jsxs("button", { type: "button", "aria-current": selected ? 'page' : undefined, "data-discord-hovered": hovered || undefined, className: cn(ITEM_CLASS, selected ? SELECTED_CLASS : REST_CLASS, isDanger && 'hover:bg-dc-background-feedback-mod-critical data-discord-hovered:bg-dc-background-feedback-mod-critical'), onClick: onClick, children: [_jsxs("span", { className: "flex items-center gap-2", children: [_jsx(Icon, { name: icon, size: 20, className: cn('shrink-0', isDanger && 'text-dc-icon-feedback-critical') }), _jsx("span", { className: cn('font-medium', isDanger && 'text-dc-text-feedback-critical'), children: label })] }), badge && _jsx("span", { className: "flex shrink-0", children: _jsx(SettingsRowBadge, { children: badge }) })] }), children] }));
}
export function SettingsModalSubnav({ items, defaultSelected }) {
    const [selected, setSelected] = useState(defaultSelected);
    const labels = items.map(subItemLabel);
    const marked = labels.find((label) => label === selected) ?? labels[0];
    return (_jsxs("ul", { className: "relative ml-[17px] flex flex-col gap-4 py-2 pl-[19px]", children: [_jsx("li", { "aria-hidden": true, className: "absolute inset-y-2 left-0 w-0.5 rounded-[1px] bg-dc-background-mod-subtle" }), items.map((item) => {
                const label = subItemLabel(item);
                const isSelected = label === marked;
                const badge = typeof item === 'string' ? undefined : item.badge;
                return (_jsxs("li", { className: "relative", children: [isSelected && _jsx("span", { "aria-hidden": true, className: "absolute inset-y-0 -left-[19px] w-0.5 rounded-full bg-dc-interactive-text-active" }), _jsxs("button", { type: "button", "aria-current": isSelected ? 'location' : undefined, className: cn('flex w-full cursor-pointer items-center justify-between gap-3 rounded-[4px] text-left text-[16px]/[20px] dc-focus-ring', isSelected ? 'text-dc-interactive-text-active' : 'text-dc-text-muted hover:text-dc-interactive-text-hover'), onClick: (event) => {
                                setSelected(label);
                                const modal = event.currentTarget.closest('[role="dialog"]');
                                if (modal)
                                    showCategory(modal, label, 'smooth');
                            }, children: [label, badge && _jsx(SettingsRowBadge, { children: badge })] })] }, label));
            })] }));
}
export function SettingsModalSidebarFooter({ version = 'stable 700817 (9913586)', appVersion, onFooterAction }) {
    return (_jsxs("div", { className: "pt-1 text-[10px]/[16px]", children: [_jsx(Tooltip, { label: "Click to copy version", delay: 500, children: _jsxs("button", { type: "button", className: "block cursor-pointer rounded-[4px] text-left text-dc-text-muted dc-focus-ring", onClick: () => onFooterAction?.('copy-version'), children: [_jsx("span", { className: "block", children: version }), appVersion && _jsx("span", { className: "block", children: appVersion })] }) }), _jsx("a", { className: "rounded-[4px] text-dc-text-link dc-focus-ring hover:underline", href: "https://discord.com/privacy", children: "Privacy Policy" }), _jsx(FooterDot, {}), _jsx("a", { className: "rounded-[4px] text-dc-text-link dc-focus-ring hover:underline", href: "https://discord.com/terms", children: "Terms of Service" }), _jsx(FooterDot, {}), _jsx("button", { type: "button", className: "cursor-pointer rounded-[4px] text-dc-text-muted dc-focus-ring hover:text-dc-text", onClick: () => onFooterAction?.('more'), children: "More" })] }));
}
function FooterDot() {
    return _jsx("span", { "aria-hidden": true, className: "mx-1 text-dc-text-muted", children: "\u2022" });
}
