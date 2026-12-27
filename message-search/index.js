'use client';
import { jsxs as _jsxs, jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const TOKEN_CLASS = 'inline-flex h-[26px] items-center border border-dc-border-muted bg-dc-background-surface-highest px-1 leading-[normal]';
export function MessageSearch({ filters = [], placeholder = 'Search', defaultValue = '', className, onChange, onClear, children, ...props }) {
    const [text, setText] = useState(String(defaultValue));
    const editor = useRef(null);
    const isEmpty = text === '' && filters.length === 0;
    useLayoutEffect(() => {
        const row = editor.current;
        if (row)
            row.scrollLeft = row.scrollWidth;
    }, [filters, text]);
    return (_jsxs("div", { className: cn('relative w-61 min-w-16 font-dc in-data-discord-channel-toolbar:ml-1', className), children: [_jsxs("div", { className: "flex h-8 items-center rounded-[8px] border border-dc-input-border bg-dc-input-background text-[14px]/[22px] font-medium text-dc-input-text", children: [_jsxs("div", { ref: editor, className: "flex min-w-0 flex-1 items-center gap-[5px] overflow-x-auto overflow-y-hidden px-1.5 [scrollbar-width:none]", children: [filters.map(({ name, answer }) => (_jsxs("span", { className: "relative -top-px inline-flex shrink-0 text-dc-text-strong", children: [_jsxs("span", { className: cn(TOKEN_CLASS, 'rounded-l-[4px] font-semibold', answer && 'border-r-0'), children: [name, ":"] }), answer && _jsx("span", { className: cn(TOKEN_CLASS, '-ml-0.5 rounded-r-[4px] border-l-0 pl-0 whitespace-pre'), children: ` ${answer}` })] }, `${name}:${answer}`))), _jsx("input", { role: "searchbox", "aria-label": placeholder, placeholder: isEmpty ? placeholder : undefined, value: text, className: cn('min-w-6 flex-1 bg-transparent text-ellipsis outline-none placeholder:text-dc-input-placeholder-text', isEmpty && 'pl-0.5'), onChange: (event) => {
                                    setText(event.currentTarget.value);
                                    onChange?.(event);
                                }, ...props })] }), isEmpty ? (_jsx(Icon, { name: "magnifying-glass", size: 16, className: "mx-1 shrink-0 text-dc-input-icon" })) : (_jsx("button", { type: "button", "aria-label": "Clear", disabled: props.disabled || props.readOnly, className: "dc-focus-ring mx-1 shrink-0 rounded-[4px] text-dc-interactive-text enabled:cursor-pointer enabled:hover:text-dc-interactive-text-hover enabled:active:text-dc-interactive-text-active", onClick: () => {
                            setText('');
                            onClear?.();
                        }, children: _jsx(Icon, { name: "x-small", size: 16 }) }))] }), children && _jsx("div", { className: "absolute top-full right-0 z-10 mt-2", children: children })] }));
}
/** The suggestions. Children are MessageSearchGroups. */
export function MessageSearchPopout({ className, ...props }) {
    return _jsx("div", { className: cn('dc-scrollbar-thin max-h-[calc(100vh-160px)] w-[356px] overflow-y-auto rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high px-2 py-3 font-dc text-[14px]/[18px] text-dc-text shadow-dc-high', className), ...props });
}
export function MessageSearchGroup({ label, onClear, children }) {
    return (_jsxs("section", { className: "grid gap-1 not-first:mt-2 not-first:before:-mx-2 not-first:before:mb-1 not-first:before:h-px not-first:before:bg-dc-border-subtle", children: [label && (_jsxs("div", { className: "flex min-h-[29px] items-center justify-between px-2 py-1", children: [_jsx("h2", { className: "text-[12px]/[16px] font-semibold text-dc-text-subtle", children: label }), onClear && (_jsx(Tooltip, { label: "Clear Search History", side: "left", children: _jsx("button", { type: "button", "aria-label": "Clear Search History", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-subtle hover:text-dc-text-strong", onClick: onClear, children: _jsx(Icon, { name: "trash", size: 18 }) }) }))] })), children] }));
}
export function MessageSearchItem({ icon, avatar, label, subtext, filter, selected, className, ...props }) {
    return (_jsx("button", { type: "button", className: cn('dc-focus-ring w-full cursor-pointer overflow-hidden rounded-[8px] text-left font-medium hover:bg-dc-background-mod-subtle', selected && 'bg-dc-background-mod-subtle', className), ...props, children: _jsxs("span", { className: "flex items-center mask-[linear-gradient(to_right,#000_90%,transparent)] px-2 py-1 whitespace-nowrap *:shrink-0", children: [icon && _jsx(Icon, { name: icon, size: 20, className: "mr-2 text-dc-text-muted" }), avatar && _jsx("img", { className: "mr-2 size-5 rounded-full object-cover", src: avatar, alt: "" }), filter && (_jsxs("span", { className: "mr-2 flex font-semibold text-dc-text-strong *:bg-dc-background-mod-strong *:py-[3px]", children: [_jsxs("span", { className: "rounded-l-[4px] pr-0.5 pl-1.5", children: [filter.name, ":"] }), _jsxs("span", { className: cn('flex items-center gap-1 rounded-r-[4px] pr-1.5 pl-0.5', filter.icon && 'gap-0.5'), children: [filter.icon && _jsx(Icon, { name: filter.icon, size: 16, className: "text-dc-text" }), filter.avatar && _jsx("img", { className: "size-4 rounded-full object-cover", src: filter.avatar, alt: "" }), filter.answer] })] })), _jsxs("span", { className: cn(avatar && 'flex gap-1'), children: [_jsx("span", { className: cn('block text-dc-text-strong', avatar && 'font-semibold text-dc-text', (filter || icon === 'magnifying-glass') && 'font-semibold'), children: label }), subtext && _jsx("span", { className: cn('block text-dc-text-muted', avatar && 'text-dc-text-subtle'), children: typeof subtext === 'string' ? subtext : _jsxs(_Fragment, { children: [_jsxs("span", { className: "mr-1 font-semibold text-dc-text-subtle", children: [subtext.name, ":"] }), subtext.answer] }) })] })] }) }));
}
