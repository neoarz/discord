'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Tag } from '../tag/index.js';
import { SelectBox, SelectList, SelectOptionContent, nextOption, selectValue } from './select-list.js';
export { SelectBox, SelectList, SelectOptionContent, nextOption, selectValue, useSelectPopover } from './select-list.js';
const TYPING_PAUSE = 750;
/** Discord's own select menu. The one in an app's message is AppSelect. */
export function Select({ options = [], value, defaultValue = [], multiple = false, placeholder = 'Select...', clearable, wrapTags, loading, readOnly, maxVisible, open, disabled, onClick, onKeyDown, onChange, className, ...props }) {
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
    function change(next) {
        setPicked(next);
        onChange?.(next);
    }
    function clear() {
        change([]);
        boxRef.current?.querySelector('button')?.focus();
    }
    function show(index = Math.max(options.findIndex((option) => option === selected.at(-1)), 0)) {
        if (readOnly)
            return;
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
            change(values.includes(picked) ? values.filter((other) => other !== picked) : [...values, picked]);
        }
    }
    /** Leaving the field takes the highlighted option, as in Discord. */
    function leave() {
        if (!isOpened)
            return;
        if (!multiple)
            pick(activeOption);
        setIsOpened(false);
    }
    function handleBlur({ currentTarget, relatedTarget }) {
        if (!currentTarget.contains(relatedTarget))
            leave();
    }
    function handleKeyDown(event) {
        onKeyDown?.(event);
        if (event.defaultPrevented)
            return;
        const { key } = event;
        setUsesMouse(false);
        if (key === 'Tab')
            return leave();
        if (key === 'Escape' && isOpened) {
            event.stopPropagation();
            setIsOpened(false);
        }
        else if (key === 'Escape' && clearable && !readOnly && selected.length > 0) {
            event.stopPropagation();
            clear();
        }
        else if (key === 'Enter' || key === ' ') {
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
    return (_jsxs("div", { className: cn('w-full min-w-0 font-dc text-[16px]/[20px]', className), onPointerDown: () => setUsesMouse(true), onBlur: handleBlur, children: [_jsxs(SelectBox, { ref: boxRef, isOpen: isOpen, disabled: disabled, readOnly: readOnly, invalid: props['aria-invalid'] === true, onClear: clearable && selected.length > 0 ? clear : undefined, onToggle: () => (isOpened ? setIsOpened(false) : show()), children: [_jsx("button", { type: "button", role: "combobox", "aria-label": placeholder, "aria-haspopup": "listbox", "aria-expanded": isOpen, "aria-controls": isOpen ? listId : undefined, "aria-activedescendant": activeOption ? `${listId}-${activeIndex}` : undefined, disabled: disabled, "aria-readonly": readOnly, className: "absolute inset-0 cursor-pointer aria-readonly:cursor-default rounded-[8px] outline-none disabled:cursor-not-allowed", onClick: (event) => {
                            onClick?.(event);
                            if (event.defaultPrevented)
                                return;
                            if (isOpened)
                                setIsOpened(false);
                            else
                                show();
                        }, onKeyDown: handleKeyDown, ...props }), _jsxs("span", { className: cn('pointer-events-none relative flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none]', multiple && selected.length > 0 ? 'p-1' : 'pl-1', wrapTags && 'flex-wrap'), children: [selected.length === 0 && _jsx("span", { className: "truncate py-1 pr-1 pl-2 text-dc-input-placeholder-text", children: placeholder }), !multiple && selected[0] && _jsx(SelectOptionContent, { option: selected[0], showDescription: false, className: "min-h-[38px] text-dc-text-strong" }), multiple && selected.map((option) => _jsx(SelectTag, { option: option, disabled: disabled, onRemove: () => pick({ ...option, disabled: false }) }, selectValue(option)))] })] }), isOpen && _jsx(SelectList, { id: listId, anchor: open ? undefined : boxRef, options: options, selected: values, activeIndex: activeIndex, usesMouse: usesMouse, multiple: multiple, loading: loading, maxVisible: maxVisible, onPick: pick })] }));
}
export function SelectTag({ option: { label, icon, emoji, avatar, image }, disabled, onRemove }) {
    return _jsx(Tag, { truncated: true, size: "sm", icon: icon, emoji: emoji, avatar: avatar, image: image, disabled: disabled, className: "pointer-events-auto shrink-0", onRemove: onRemove, children: label });
}
