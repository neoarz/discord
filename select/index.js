'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Tag } from '../tag/index.js';
import { SelectBox, SelectList, SelectOptionContent, nextOption, selectValue } from './select-list.js';
export { SelectBox, SelectList, SelectOptionContent, nextOption, selectValue, useSelectPopover } from './select-list.js';
const TYPING_PAUSE = 750;
/** Discord's own select menu. The one in an app's message is AppSelect. */
export function Select({ options = [], value, defaultValue = [], multiple = false, placeholder = 'Select...', clearable, wrapTags, loading, readOnly, maxVisible, open, disabled, name, form, autoComplete, onClick, onKeyDown, onChange, className, ...props }) {
    const [picked, setPicked] = useState([defaultValue].flat());
    const [isOpened, setIsOpened] = useState(false);
    const [activeIndex, setActiveIndex] = useState(null);
    const [usesMouse, setUsesMouse] = useState(false);
    const typed = useRef({ text: '', at: 0 });
    const boxRef = useRef(null);
    const listId = useId();
    const values = value === undefined ? picked : [value].flat();
    const selected = options.filter((option) => values.includes(selectValue(option)));
    const isOpen = open || (isOpened && !disabled);
    const activeOption = isOpened && !loading ? options[activeIndex ?? -1] : undefined;
    useEffect(() => {
        if (!isOpened)
            return;
        const dismiss = (event) => {
            if (event.target instanceof Node && !boxRef.current?.parentElement?.contains(event.target))
                setIsOpened(false);
        };
        document.addEventListener('click', dismiss, true);
        return () => document.removeEventListener('click', dismiss, true);
    }, [isOpened]);
    function change(next) {
        setPicked(next);
        onChange?.(next);
    }
    function clear() {
        change([]);
        boxRef.current?.querySelector('button')?.focus();
    }
    function show(index = Math.max(options.findIndex((option) => option === selected.at(-1)), 0)) {
        if (readOnly || disabled)
            return;
        boxRef.current?.querySelector('button')?.focus();
        setActiveIndex(options.length > 0 ? index : null);
        setIsOpened(true);
    }
    function pick(option) {
        if (!option || option.disabled || disabled || readOnly)
            return;
        const picked = selectValue(option);
        if (!multiple) {
            change([picked]);
            setIsOpened(false);
        }
        else {
            const others = selected.map(selectValue).filter((other) => other !== picked);
            change(values.includes(picked) ? others : [...others, picked]);
        }
    }
    function handleBlur({ currentTarget, relatedTarget }) {
        if (!currentTarget.contains(relatedTarget))
            setIsOpened(false);
    }
    function handleKeyDown(event) {
        onKeyDown?.(event);
        if (readOnly || event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229)
            return;
        const { key } = event;
        setUsesMouse(false);
        if (key === 'Tab') {
            if (!multiple)
                pick(activeOption);
            setIsOpened(false);
            return;
        }
        if (multiple && selected.length && (key === 'Backspace' || key === 'ArrowLeft' || key === 'ArrowRight')) {
            event.stopPropagation();
            focusSelectTag(boxRef, key === 'ArrowLeft' ? 0 : -1);
        }
        else if (event.altKey && key === 'ArrowDown') {
            if (!isOpened)
                show();
        }
        else if (event.altKey && key === 'ArrowUp' && isOpened) {
            if (activeOption && !activeOption.disabled)
                pick(activeOption);
            else
                setIsOpened(false);
        }
        else if (key === 'Escape' && isOpened) {
            event.stopPropagation();
            setIsOpened(false);
        }
        else if (key === 'Escape' && clearable && selected.length > 0) {
            event.stopPropagation();
            clear();
        }
        else if (key === 'Enter' || key === ' ') {
            event.stopPropagation();
            if (isOpened)
                pick(activeOption);
            else
                show();
        }
        else if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(key)) {
            if (isOpened)
                setActiveIndex(nextOption(key, activeIndex, options.length));
            else if (key === 'Home')
                show(0);
            else if (key === 'End')
                show(options.length - 1);
            else
                show();
        }
        else if (key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
            const isSameWord = event.timeStamp - typed.current.at < TYPING_PAUSE;
            const text = (isSameWord ? typed.current.text : '') + key.toLowerCase();
            typed.current = { text, at: event.timeStamp };
            const match = options.findIndex(({ label }) => label.toLowerCase().startsWith(text));
            if (match < 0)
                return;
            show(match);
        }
        else
            return;
        event.preventDefault();
    }
    return (_jsxs("div", { className: cn('w-full min-w-0 font-dc text-[16px]/[20px]', className), onPointerDown: () => setUsesMouse(true), onPointerMove: () => setUsesMouse(true), onBlur: handleBlur, children: [_jsxs(SelectBox, { ref: boxRef, isOpen: isOpen, disabled: disabled, readOnly: readOnly, invalid: props['aria-invalid'] === true, onClear: clearable && selected.length > 0 ? clear : undefined, onToggle: () => (isOpened ? setIsOpened(false) : show()), children: [_jsx("button", { type: "button", role: "combobox", "aria-label": placeholder, "aria-haspopup": "listbox", "aria-expanded": isOpen, "aria-busy": loading, form: form, "aria-controls": isOpen ? listId : undefined, "aria-activedescendant": activeOption ? `${listId}-${activeIndex}` : undefined, disabled: disabled, "aria-readonly": readOnly, className: "absolute inset-0 cursor-pointer aria-readonly:cursor-default rounded-[8px] outline-none disabled:cursor-not-allowed", onClick: (event) => {
                            onClick?.(event);
                            if (event.defaultPrevented)
                                return;
                            if (isOpened)
                                setIsOpened(false);
                            else
                                show();
                        }, onKeyDown: handleKeyDown, ...props }), _jsxs("span", { className: cn('pointer-events-none relative flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none]', multiple && selected.length > 0 ? 'p-1' : 'pl-1', wrapTags && 'flex-wrap'), children: [selected.length === 0 && _jsx("span", { className: "truncate py-1 pr-1 pl-2 text-dc-input-placeholder-text", children: placeholder }), !multiple && selected[0] && _jsx(SelectOptionContent, { option: selected[0], showDescription: false, className: "min-h-[38px] text-dc-text-strong" }), multiple && _jsx(SelectTags, { box: boxRef, tags: selected.map(({ label, value }) => ({ label, value })), wrap: wrapTags, fixed: disabled || readOnly, onRemove: pick })] })] }), _jsx(SelectValues, { name: name, form: form, disabled: disabled, autoComplete: autoComplete, options: options, multiple: multiple, values: values, onChange: change }), isOpen && _jsx(SelectList, { id: listId, tabIndex: -1, anchor: open ? undefined : boxRef, options: options, selected: values, activeIndex: activeIndex, usesMouse: usesMouse, multiple: multiple, loading: loading, maxVisible: maxVisible, onPick: pick })] }));
}
export function SelectTag({ option: { label, icon, emoji, avatar, image }, disabled, fixed, onRemove }) {
    return _jsx(Tag, { truncated: true, size: "sm", icon: icon, emoji: emoji, avatar: avatar, image: image, disabled: disabled, tabIndex: fixed ? -1 : undefined, className: cn('shrink-0', fixed ? 'pointer-events-none' : 'pointer-events-auto'), onRemove: onRemove, children: label });
}
export function SelectValues({ name, form, disabled, autoComplete, multiple, options, values, onChange }) {
    if (!name && (!autoComplete || autoComplete === 'off'))
        return null;
    const known = values.filter((value) => options.some((option) => selectValue(option) === value));
    return (_jsxs("select", { "aria-hidden": true, tabIndex: -1, className: "sr-only", name: name, form: form, disabled: disabled, autoComplete: autoComplete, multiple: multiple, value: multiple ? known : known[0] ?? '', onChange: (event) => onChange?.(Array.from(event.currentTarget.selectedOptions, (option) => option.value)), children: [!multiple && !known.length && _jsx("option", { value: "", disabled: true }), options.map((option) => _jsx("option", { value: selectValue(option), children: option.label }, selectValue(option)))] }));
}
export function focusSelectTag(box, index) {
    [...box.current?.querySelectorAll('[data-select-tag]:not([aria-disabled=true])') ?? []].at(index)?.focus();
}
export function SelectTags({ box, tags, wrap, disabled, fixed, onRemove }) {
    const values = tags.map(selectValue).join();
    const group = useRef(null);
    useEffect(() => {
        if (wrap || !values)
            return;
        const timeout = setTimeout(() => {
            // `scrollIntoView` would also scroll the page.
            const row = group.current?.parentElement;
            row?.scrollTo({ left: row.scrollWidth, behavior: 'smooth' });
        }, 10);
        return () => clearTimeout(timeout);
    }, [values, wrap]);
    if (!tags.length)
        return null;
    const enabled = tags.filter((option) => !disabled && !option.disabled);
    return (_jsx("span", { ref: group, role: "group", "aria-label": "Selected", className: "contents", children: tags.map((option) => {
            const index = enabled.indexOf(option);
            const isDimmed = index < 0;
            return (_jsx("span", { "data-select-tag": true, role: "group", "aria-label": option.label, "aria-disabled": isDimmed, tabIndex: -1, className: "block max-w-full shrink-0 rounded-[4px] outline-dc-border-focus focus-visible:outline-2", onKeyDown: (event) => {
                    const { key } = event;
                    if (key === 'ArrowLeft' || key === 'ArrowRight') {
                        focusSelectTag(box, (index + (key === 'ArrowLeft' ? -1 : 1)) % enabled.length);
                    }
                    else if (key === 'Backspace' || key === 'Delete') {
                        if (enabled.length > 1)
                            focusSelectTag(box, index + 1 < enabled.length ? index + 1 : index - 1);
                        else
                            box.current?.querySelector('[role=combobox]')?.focus();
                        onRemove(option);
                    }
                    else
                        return;
                    event.stopPropagation();
                    event.preventDefault();
                }, children: _jsx(SelectTag, { option: option, disabled: isDimmed, fixed: fixed, onRemove: () => onRemove(option) }) }, selectValue(option)));
        }) }));
}
