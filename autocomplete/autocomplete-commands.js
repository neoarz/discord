'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState } from 'react';
import { cn, moveFocus } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
import { AutocompleteMessage } from './autocomplete-message.js';
export function AutocompleteCommand({ name, description, options = [], user, compact, selected = false, className, ...props }) {
    const required = options.filter((option) => option.required);
    const optionalCount = options.length - required.length;
    return (_jsx("button", { type: "button", role: "option", "aria-selected": selected, className: cn('group/command dc-focus-ring mx-2 block shrink-0 cursor-pointer rounded-[3px] p-2 text-left -outline-offset-2 dc-hover:bg-dc-interactive-background-hover aria-selected:bg-dc-interactive-background-hover', className), ...props, children: _jsxs("span", { className: "flex h-10 items-center text-dc-interactive-text", children: [!compact && _jsx(AutocompleteCommandImage, { user: user, className: cn('mt-1 mr-4 size-8 self-start', user && 'rounded-full object-cover') }), _jsxs("span", { className: "flex min-w-0 grow flex-col overflow-hidden", children: [_jsxs("span", { className: "flex items-center", children: [_jsxs("span", { className: "shrink-0 truncate text-[16px]/[20px] font-medium text-dc-interactive-text-active", children: ["/", name] }), options.length > 0 && (_jsxs("span", { className: "hidden items-center group-aria-selected/command:flex group-dc-hover/command:flex", children: [required.map((option) => _jsx("span", { className: "ml-2 rounded-[4px] bg-dc-primary-800 px-1 text-[14px]/[18px] text-dc-text-strong dc-light:bg-dc-primary-300", children: option.name }, option.name)), optionalCount > 0 && _jsxs("span", { className: "ml-2 border-l border-dc-border-subtle pl-2 text-[14px]/[18px] text-dc-text-muted", children: ["+", optionalCount, " optional"] })] }))] }), _jsx("span", { className: "mt-1 truncate text-[12px]/[16px]", children: description })] }), _jsx("span", { className: "ml-4 max-w-2/5 shrink-0 truncate text-right text-[12px]/[16px]", children: user?.name ?? 'Built-In' })] }) }));
}
export function AutocompleteCommandBrowser({ groups, defaultSelectedIndex = 0, className, onSelect }) {
    const [filteredIndex, setFilteredIndex] = useState();
    const listRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(defaultSelectedIndex);
    const selectedIndex = filteredIndex ?? activeIndex;
    const shown = filteredIndex === undefined ? groups : groups.slice(filteredIndex, filteredIndex + 1);
    function filter(index) {
        setFilteredIndex(index === filteredIndex ? undefined : index);
        setActiveIndex(0);
        listRef.current?.scrollTo(0, 0);
    }
    function trackGroup() {
        const list = listRef.current;
        if (!list || filteredIndex !== undefined)
            return;
        const top = list.getBoundingClientRect().top + 20;
        const active = Array.from(list.children).findLastIndex((group) => group.getBoundingClientRect().top <= top);
        setActiveIndex(Math.max(0, active));
    }
    return (_jsxs("div", { className: cn('flex h-[420px] overflow-hidden rounded-[5px] bg-dc-background-surface-high font-dc whitespace-nowrap shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]', className), children: [_jsx("div", { className: "w-12 shrink-0 overflow-y-auto bg-dc-background-base-lowest px-2 pt-4 [scrollbar-width:none]", children: groups.map(({ user, frequent }, index) => (_jsxs("div", { children: [!user && !frequent && index > 0 && _jsx("hr", { className: "my-2 border-dc-border-subtle" }), _jsx(Tooltip, { label: groupName(user, frequent), side: "right", children: _jsx("button", { type: "button", "aria-label": groupName(user, frequent), "aria-pressed": index === selectedIndex, className: cn('dc-focus-ring mb-2 flex size-8 cursor-pointer items-center justify-center overflow-hidden rounded-[16px] transition-[border-radius] duration-150 hover:rounded-[10px] aria-pressed:rounded-[10px]', !user && 'rounded-[8px] text-dc-interactive-text hover:bg-dc-interactive-background-hover hover:text-dc-interactive-text-hover aria-pressed:bg-dc-background-base-low aria-pressed:text-dc-interactive-text-active dc-light:aria-pressed:text-dc-primary-500'), onClick: () => filter(index), children: _jsx(AutocompleteCommandImage, { user: user, frequent: frequent, className: user ? 'size-8' : 'size-6' }) }) })] }, groupName(user, frequent)))) }), _jsx("div", { ref: listRef, onScroll: trackGroup, role: "listbox", "aria-label": "Commands", className: "dc-scrollbar-thin min-w-0 flex-1 overflow-y-auto py-2 pl-2", onKeyDown: (event) => moveFocus(event, '[role="option"]'), children: shown.map(({ user, frequent, commands, loading }) => (_jsxs("div", { role: "group", "aria-label": groupName(user, frequent), className: "mb-4 last:mb-0", children: [_jsxs("h3", { className: "sticky -top-2 z-1 flex h-8 items-center gap-1 bg-dc-background-surface-high px-2 text-[14px]/[18px] font-semibold text-dc-text", children: [_jsx(AutocompleteCommandImage, { user: user, frequent: frequent, className: cn('size-4 text-dc-interactive-text', user && 'rounded-full') }), groupName(user, frequent)] }), commands.map((command) => {
                            const app = command.user ?? user;
                            return _jsx(AutocompleteCommand, { ...command, user: app, compact: !frequent, className: "mx-0 w-full", onClick: () => onSelect?.(command.name, app) }, `${app?.name}:${command.name}`);
                        }), loading && LOADING_WIDTHS.map(([name, description, source]) => (_jsxs("div", { "aria-hidden": true, className: "flex h-14 items-center p-2 *:rounded-[16px]", children: [_jsxs("span", { className: "flex min-w-0 grow flex-col gap-2 *:h-4 *:rounded-[16px]", children: [_jsx("span", { className: "bg-dc-background-mod-strong", style: { maxWidth: name } }), _jsx("span", { className: "bg-dc-background-base-low", style: { maxWidth: description } })] }), _jsx("span", { className: "ml-4 h-4 shrink-0 bg-dc-background-base-low", style: { width: source } })] }, name))), commands.length === 0 && !loading && _jsxs(AutocompleteMessage, { className: "h-[340px]", children: ["You don't have permission to use any commands from ", _jsx("strong", { className: "font-bold", children: groupName(user, frequent) })] })] }, groupName(user, frequent)))) })] }));
}
const LOADING_WIDTHS = [[96, 420, 72], [72, 260, 54], [112, 340, 88]];
function groupName(user, frequent) {
    return frequent ? 'Frequently Used' : user?.name ?? 'Built-In';
}
function AutocompleteCommandImage({ user, frequent, className }) {
    if (user)
        return _jsx("img", { className: cn('shrink-0 rounded-[inherit] object-cover', className), src: user.avatar, alt: "" });
    return _jsx(Icon, { name: frequent ? 'clock' : 'slash-box', className: cn('shrink-0', className) });
}
