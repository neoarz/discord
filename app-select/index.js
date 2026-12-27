'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { cn, moveFocus } from '../utils.js';
import { ButtonAppDots } from '../button/index.js';
import { Emoji } from '../emoji/index.js';
import { IconCircleCheck, Icon } from '../icon/index.js';
import { useAppSelectPopover } from './app-select-popover.js';
export { AppSelectSearch } from './app-select-search.js';
const MOST_VISIBLE = 5;
const BORDERS_WIDTH = 2;
export function AppSelect({ options = [], value, defaultValue = [], multiple = false, maxValues = Infinity, clearable, placeholder = 'Make a selection', open, loading, error, disabled, onChange, 'aria-labelledby': labelId, className }) {
    const [picked, setPicked] = useState([defaultValue].flat());
    const [isOpened, setIsOpened] = useState(false);
    const values = value === undefined ? picked : [value].flat();
    const isShown = options.length > 0 && (open || (isOpened && !disabled));
    const id = useId();
    const ref = useRef(null);
    const triggerRef = useRef(null);
    const listRef = useRef(null);
    const hasEmoji = options.some(({ emoji }) => emoji);
    const selected = options.filter((option) => values.includes(optionValue(option)));
    useAppSelectPopover(triggerRef, listRef, isShown && !open);
    if (disabled && isOpened)
        setIsOpened(false);
    useLayoutEffect(() => {
        const list = listRef.current;
        const firstHidden = list?.children[MOST_VISIBLE];
        if (list)
            list.style.maxHeight = firstHidden instanceof HTMLElement ? `${firstHidden.offsetTop + BORDERS_WIDTH}px` : '';
    }, [isShown, options]);
    useEffect(() => {
        if (!isOpened)
            return;
        const list = listRef.current;
        (list?.querySelector('[aria-selected="true"]:enabled') ?? list?.querySelector(':enabled'))?.focus();
        const onPointerDown = ({ target }) => !(target instanceof Node && ref.current?.contains(target)) && setIsOpened(false);
        document.addEventListener('pointerdown', onPointerDown);
        return () => document.removeEventListener('pointerdown', onPointerDown);
    }, [isOpened]);
    function close() {
        setIsOpened(false);
        triggerRef.current?.focus();
    }
    /** Also keeps a modal around the field open. */
    function closeOnEscape(event) {
        if (event.key !== 'Escape' || !isOpened)
            return;
        event.preventDefault();
        event.stopPropagation();
        close();
    }
    function change(next) {
        setPicked(next);
        onChange?.(next);
    }
    function pick(option) {
        if (disabled)
            return;
        if (!multiple) {
            change(clearable && values.includes(option) ? [] : [option]);
            close();
        }
        else {
            change(values.includes(option) ? values.filter((other) => other !== option) : [...values, option]);
        }
    }
    return (_jsxs("div", { ref: ref, "data-discord-app-controls": true, onKeyDown: closeOnEscape, onBlur: ({ currentTarget, relatedTarget }) => relatedTarget && !currentTarget.contains(relatedTarget) && setIsOpened(false), className: cn('relative w-[400px] max-w-full min-w-0 in-data-discord-app-field:w-full text-[16px]/[20px]', disabled && 'cursor-not-allowed opacity-50', className), children: [_jsxs("button", { ref: triggerRef, type: "button", disabled: disabled, "aria-busy": loading, "aria-haspopup": "listbox", "aria-expanded": isShown, id: id, "aria-labelledby": labelId && `${labelId} ${id}`, className: "flex min-h-10 w-full cursor-pointer items-center gap-2 rounded-[8px] border border-dc-input-border bg-dc-input-background py-2 pr-2 pl-3 text-left font-medium text-dc-input-text dc-focus-ring disabled:cursor-not-allowed", onClick: () => setIsOpened(!isOpened), onKeyDown: (event) => {
                    if (event.key !== 'ArrowDown')
                        return;
                    event.preventDefault();
                    setIsOpened(true);
                }, children: [multiple && selected.length > 0 ? _jsx(Tags, { options: selected }) : _jsx(SelectedValue, { option: selected[0], placeholder: placeholder }), loading ? _jsx(ButtonAppDots, {}) : _jsx(Icon, { name: "chevron-small-down", size: 18, className: cn('shrink-0 text-dc-text', isShown && 'rotate-180') })] }), isShown && (_jsx("div", { ref: listRef, popover: open ? undefined : 'manual', role: "listbox", tabIndex: -1, onKeyDown: (event) => moveFocus(event, ':enabled'), "aria-multiselectable": multiple, className: cn('dc-scrollbar-thin overflow-x-hidden overflow-y-auto rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher p-0', open ? 'relative mt-2' : 'fixed inset-auto m-0'), children: options.map((option) => (_jsx(OptionRow, { option: option, isSelected: selected.includes(option), isFull: multiple && selected.length >= maxValues && !selected.includes(option), isIndented: hasEmoji && !option.emoji, onPick: () => pick(optionValue(option)) }, optionValue(option)))) })), error && _jsx(AppSelectError, { children: error })] }));
}
export function AppSelectError({ children, className }) {
    return (_jsxs("p", { role: "alert", className: cn('my-1 flex items-center gap-2 text-[16px]/[20px] text-dc-text-feedback-critical', className), children: [_jsx(Icon, { name: "circle-error", size: 16, className: "shrink-0 text-dc-icon-feedback-critical" }), children] }));
}
function optionValue({ value, label }) {
    return value ?? label;
}
function SelectedValue({ option, placeholder }) {
    if (!option)
        return _jsx("span", { className: "min-w-0 flex-1 truncate text-dc-text-subtle", children: placeholder });
    return (_jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [option.emoji && _jsx(Emoji, { value: option.emoji, className: "size-[22px]" }), _jsx("span", { className: "truncate", children: option.label })] }));
}
function Tags({ options }) {
    return (_jsx("span", { className: "flex min-w-0 flex-1 flex-wrap gap-1 overflow-hidden", children: options.map(({ value, label, emoji }) => (_jsxs("span", { className: "flex h-8 max-w-[230px] shrink-0 items-center rounded-[3px] bg-dc-background-base-low px-2 text-dc-interactive-text-active", children: [emoji && _jsx(Emoji, { value: emoji, className: "mr-2 size-4 shrink-0" }), _jsx("span", { className: "truncate", children: label })] }, value ?? label))) }));
}
function OptionRow({ option: { label, description, emoji, disabled }, isSelected, isFull, isIndented, onPick }) {
    return (_jsxs("button", { type: "button", role: "option", tabIndex: -1, "aria-selected": isSelected, disabled: disabled || isFull, className: cn('flex w-full cursor-pointer items-center gap-2 p-2 text-left outline-none enabled:hover:bg-dc-interactive-background-hover enabled:focus-visible:bg-dc-interactive-background-hover disabled:cursor-not-allowed disabled:opacity-50', isSelected && 'bg-dc-background-mod-strong enabled:hover:bg-dc-background-mod-strong enabled:focus-visible:bg-dc-background-mod-strong'), onClick: onPick, children: [emoji && _jsx(Emoji, { value: emoji, className: "size-[22px]" }), _jsxs("span", { className: cn('min-w-0 flex-1', isIndented && 'ml-[27px]', isFull && 'opacity-60'), children: [_jsx("span", { className: "mb-1 block truncate text-[14px]/[18px] font-semibold text-dc-text-strong", children: label }), description && _jsx("span", { className: cn('block text-[14px]/[18px] text-dc-text-subtle', isSelected && 'font-medium'), children: description })] }), isSelected && _jsx(IconCircleCheck, { size: 20, className: "shrink-0 text-dc-background-brand" })] }));
}
