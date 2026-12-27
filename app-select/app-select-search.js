'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { AppSelectError } from '../app-select/index.js';
import { Avatar } from '../avatar/index.js';
import { ButtonAppDots } from '../button/index.js';
import { ChannelIcon } from '../channel-icon/index.js';
import { Checkbox } from '../checkbox/index.js';
import { Icon, IconCircleCheck } from '../icon/index.js';
import { Spinner } from '../spinner/index.js';
import { TEXT_INPUT_BOX_CLASS } from '../text-input/index.js';
import { useAppSelectPopover } from './app-select-popover.js';
const ROW_ICON = 24;
const TAG_ICON = 16;
export function AppSelectSearch({ options, value, defaultValue = [], multiple = false, placeholder = 'Make a selection', open, optionsLoading, loading, error, disabled, onChange, onSearch, 'aria-labelledby': labelId, className }) {
    const [picked, setPicked] = useState([defaultValue].flat());
    const [isOpened, setIsOpened] = useState(false);
    const [query, setQuery] = useState();
    const [highlighted, setHighlighted] = useState();
    const id = useId();
    const ref = useRef(null);
    const fieldRef = useRef(null);
    const inputRef = useRef(null);
    const listRef = useRef(null);
    const values = value === undefined ? picked : [value].flat();
    // Selected people and roles can outlive a page of search results.
    const [saved, setSaved] = useState([]);
    const selected = values.flatMap((key) => options.find((option) => optionValue(option) === key) ?? saved.find((option) => optionValue(option) === key) ?? []);
    if (saved.length !== selected.length || selected.some((option, index) => option !== saved[index]))
        setSaved(selected);
    const [focusedTag, setFocusedTag] = useState();
    const [single] = multiple ? [] : selected;
    const isShown = open || (isOpened && !disabled);
    const shown = optionsLoading ? [] : options.filter((option) => matches(option, query));
    const highlightedIndex = shown.length ? Math.max(0, shown.findIndex((option) => optionValue(option) === highlighted)) : -1;
    const optionId = (index) => `${id}-option-${index}`;
    useAppSelectPopover(fieldRef, listRef, isShown && !open);
    if (disabled && isOpened)
        close();
    if (optionsLoading && highlighted !== undefined)
        setHighlighted(undefined);
    useLayoutEffect(() => {
        const list = listRef.current;
        const row = list?.children[highlightedIndex];
        if (!isOpened || !list || !(row instanceof HTMLElement))
            return;
        if (row.offsetTop < list.scrollTop)
            list.scrollTop = row.offsetTop;
        else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight)
            list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight;
    }, [highlightedIndex, isOpened, options]);
    useEffect(() => {
        if (!isOpened)
            return;
        const onPointerDown = ({ target }) => !(target instanceof Node && ref.current?.contains(target)) && close();
        document.addEventListener('pointerdown', onPointerDown);
        return () => document.removeEventListener('pointerdown', onPointerDown);
    }, [isOpened]);
    function openList() {
        if (disabled || isOpened)
            return;
        setIsOpened(true);
        setHighlighted(selected.map(optionValue).at(-1) ?? options.map(optionValue)[0]);
    }
    function close() {
        setIsOpened(false);
        setQuery(undefined);
    }
    function search(text) {
        openList();
        setQuery(text);
        setHighlighted(undefined);
        onSearch?.(text);
    }
    function change(next) {
        setPicked(next);
        onChange?.(next);
    }
    function pick(option) {
        if (disabled)
            return;
        inputRef.current?.focus();
        if (!multiple) {
            change([option]);
            close();
            return;
        }
        change(values.includes(option) ? values.filter((other) => other !== option) : [...values, option]);
        setQuery(undefined);
    }
    function move(step) {
        if (!shown.length)
            return;
        const next = (highlightedIndex + step + shown.length) % shown.length;
        setHighlighted(shown.map(optionValue)[next]);
    }
    function handleKeyDown(event) {
        if ((event.key === 'Backspace' || event.key === 'ArrowLeft') && multiple && !query && selected.length) {
            event.preventDefault();
            fieldRef.current?.querySelector('[data-tag]:last-of-type')?.focus();
        }
        if (event.key === 'Enter' && isOpened) {
            event.preventDefault();
            const option = shown[highlightedIndex];
            if (option)
                pick(optionValue(option));
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')
            return;
        event.preventDefault();
        if (isOpened)
            move(event.key === 'ArrowDown' ? 1 : -1);
        else
            openList();
    }
    /** Also keeps a modal around the field open. */
    function closeOnEscape(event) {
        if (event.key !== 'Escape' || !isOpened)
            return;
        event.preventDefault();
        event.stopPropagation();
        close();
    }
    function handleTagKey(event, index, key) {
        const back = event.key === 'Backspace' || event.key === 'ArrowLeft';
        if (!back && event.key !== 'Delete' && event.key !== 'ArrowRight')
            return;
        event.preventDefault();
        event.stopPropagation();
        const tags = fieldRef.current?.querySelectorAll('[data-tag]');
        if (!tags)
            return;
        const step = back ? -1 : 1;
        if (event.key === 'Backspace' || event.key === 'Delete') {
            (tags[index + step] ?? tags[index - step] ?? inputRef.current)?.focus();
            change(values.filter((other) => other !== key));
        }
        else {
            tags[(index + step + tags.length) % tags.length]?.focus();
        }
    }
    const inputWidth = selected.length && !isShown ? 'Select'.length : placeholder.length;
    return (_jsxs("div", { ref: ref, "data-discord-app-controls": true, onKeyDown: closeOnEscape, onBlur: ({ currentTarget, relatedTarget }) => relatedTarget && !currentTarget.contains(relatedTarget) && close(), className: cn('relative w-[400px] max-w-full min-w-0 text-[16px]/[20px] in-data-discord-app-field:w-full', className), children: [_jsxs("div", { ref: fieldRef, className: cn(TEXT_INPUT_BOX_CLASS, 'min-h-10 cursor-pointer gap-1 pr-2', disabled && 'cursor-not-allowed'), onMouseDown: (event) => {
                    if (disabled || event.target instanceof HTMLInputElement)
                        return;
                    event.preventDefault();
                    inputRef.current?.focus();
                }, onClick: openList, children: [_jsxs("div", { className: cn('min-w-0 flex-1', multiple ? 'pb-1.5 pl-1.5' : 'flex items-center gap-2 py-2 pl-3'), children: [single && _jsx(OptionPicture, { option: single, size: ROW_ICON }), multiple && selected.map((option, index) => {
                                const key = optionValue(option);
                                return (_jsx(SelectedTag, { option: option, disabled: disabled, tabIndex: (focusedTag === undefined ? index === 0 : focusedTag === key) ? 0 : -1, onFocus: () => setFocusedTag(key), onBlur: () => setFocusedTag(undefined), onKeyDown: (event) => handleTagKey(event, index, key), onRemove: () => pick(key) }, key));
                            }), _jsx("input", { ref: inputRef, role: "combobox", "aria-labelledby": labelId, "aria-label": labelId ? undefined : placeholder, "aria-autocomplete": "list", "aria-expanded": isShown, "aria-controls": `${id}-list`, "aria-activedescendant": isShown && highlightedIndex >= 0 ? optionId(highlightedIndex) : undefined, "aria-busy": loading || optionsLoading, disabled: disabled, autoComplete: "off", placeholder: selected.length || query?.trim() ? undefined : placeholder, value: query ?? (isOpened ? '' : (single?.label ?? '')), className: cn('cursor-pointer border-0 bg-transparent p-0 font-normal text-inherit outline-none placeholder:text-dc-input-placeholder-text placeholder:opacity-100 disabled:cursor-not-allowed', multiple ? 'mt-1 ml-1 h-8 max-w-full' : 'min-w-0 flex-1 truncate', multiple && selected.length > 0 && !isShown && 'opacity-0'), style: multiple ? { width: `${Math.max(inputWidth, query?.length ?? 0)}ch` } : undefined, onChange: ({ currentTarget }) => search(currentTarget.value), onKeyDown: handleKeyDown })] }), loading ? _jsx(ButtonAppDots, {}) : (_jsxs("span", { className: "flex shrink-0 items-center gap-1 text-dc-text", children: [!multiple && (query || single) && (_jsx("button", { type: "button", "aria-label": "Clear", disabled: disabled, className: "dc-focus-ring cursor-pointer rounded-[4px] disabled:cursor-not-allowed", onClick: (event) => {
                                    event.stopPropagation();
                                    change([]);
                                    setQuery(undefined);
                                    openList();
                                }, children: _jsx(Icon, { name: "x-small", size: 16 }) })), _jsx("button", { type: "button", "aria-label": isShown ? 'Close' : 'Open', disabled: disabled, className: "dc-focus-ring cursor-pointer rounded-[4px] disabled:cursor-not-allowed", onClick: (event) => {
                                    event.stopPropagation();
                                    if (isOpened)
                                        close();
                                    else
                                        openList();
                                }, children: _jsx(Icon, { name: isShown ? 'chevron-small-up' : 'chevron-small-down', size: 18 }) })] }))] }), isShown && (_jsx("div", { ref: listRef, id: `${id}-list`, popover: open ? undefined : 'manual', role: "listbox", "aria-label": placeholder, "aria-multiselectable": multiple, className: cn('dc-scrollbar-thin max-h-[220px] overflow-x-hidden overflow-y-auto rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher p-0 text-dc-text-subtle', open ? 'relative mt-2' : 'fixed inset-auto m-0'), children: optionsLoading ? _jsx("div", { className: "flex h-10 items-center justify-center", children: _jsx(Spinner, { type: "pulsing-ellipsis" }) })
                    : shown.length === 0 ? _jsx("p", { className: "p-3 text-center text-[16px]/[20px] text-dc-text-muted", children: "No results found" })
                        : shown.map((option, index) => (_jsx(OptionRow, { id: optionId(index), option: option, multiple: multiple, isSelected: selected.includes(option), isHighlighted: isOpened && index === highlightedIndex, onPick: () => pick(optionValue(option)) }, optionValue(option)))) })), error && _jsx(AppSelectError, { children: error })] }));
}
function optionValue({ value, label }) {
    return value ?? label;
}
function matches({ label, username }, query = '') {
    const text = query.trim().toLowerCase();
    return [label, username].some((name) => name?.toLowerCase().includes(text));
}
function OptionPicture({ option: { avatar, status, roleColor, roleIcon, channelType }, size }) {
    if (avatar)
        return _jsx(Avatar, { src: avatar, size: size, status: size === ROW_ICON ? status : undefined });
    if (channelType)
        return _jsx(ChannelIcon, { type: channelType, size: size, className: "text-current" });
    if (roleIcon)
        return _jsx("img", { className: "shrink-0 object-contain", style: { width: size, height: size }, src: roleIcon, alt: "" });
    return _jsx(Icon, { name: "shield-user", size: size, className: "shrink-0", style: { color: roleColor ?? '#99aab5' } });
}
function SelectedTag({ option, onRemove, ...props }) {
    return (_jsxs("button", { type: "button", "data-tag": true, ...props, className: "dc-focus-ring mt-1 mr-1.5 inline-flex max-w-full cursor-pointer items-center rounded-[4px] border border-dc-border-muted bg-dc-background-base-low px-2 py-1 align-middle text-[14px]/[20px] font-medium text-dc-interactive-text-active disabled:cursor-not-allowed", onClick: (event) => {
            event.stopPropagation();
            onRemove();
        }, children: [_jsx("span", { className: "mr-2 flex", children: _jsx(OptionPicture, { option: option, size: TAG_ICON }) }), _jsx("span", { className: "truncate", children: option.label }), _jsx("span", { className: "sr-only", children: "Remove" }), _jsx(Icon, { name: "x-small", size: 16, className: "ml-2 shrink-0 text-dc-interactive-text" })] }));
}
function OptionRow({ id, option, multiple, isSelected, isHighlighted, onPick }) {
    return (_jsxs("div", { id: id, role: "option", "aria-selected": isSelected, "data-discord-hovered": isHighlighted || undefined, className: cn('flex h-11 cursor-pointer items-center p-3 dc-hover:bg-dc-interactive-background-hover dc-hover:text-dc-interactive-text-hover', isSelected && 'font-medium text-dc-text', isSelected && !multiple && 'bg-dc-interactive-background-selected! text-dc-interactive-text-active!'), onMouseDown: (event) => event.preventDefault(), onClick: onPick, children: [_jsx("span", { className: "mr-2 flex shrink-0", children: _jsx(OptionPicture, { option: option, size: ROW_ICON }) }), _jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-1 overflow-hidden leading-[1.2] whitespace-nowrap", children: [option.label, option.username && _jsx("span", { className: "text-dc-text-muted", children: option.username }), option.memberCount !== undefined && _jsxs("span", { className: "flex items-center text-dc-text-muted", children: [_jsx(Icon, { name: "user", size: 18 }), _jsx("span", { className: "mx-1", children: option.memberCount })] })] }), multiple && _jsx("span", { inert: true, className: "shrink-0", children: _jsx(Checkbox, { checked: isSelected, readOnly: true }) }), isSelected && !multiple && _jsx(IconCircleCheck, { size: 24, className: "shrink-0 text-dc-brand-500" })] }));
}
