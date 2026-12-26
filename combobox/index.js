'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { SelectBox, SelectList, SelectOptionContent, SelectTag, nextOption, selectValue } from '../select/index.js';
import { TEXT_INPUT_FIELD_CLASS } from '../text-input/index.js';
import { rankOptions } from './combobox-ranking.js';
export function Combobox({ options = [], value, defaultValue = [], defaultQuery = '', multiple = false, placeholder = 'Select...', clearable, wrapTags, showTags = true, showArrow, loading, maxVisible, open, disabled, onChange, onQueryChange, className, ...props }) {
    const [picked, setPicked] = useState([defaultValue].flat());
    const [query, setQuery] = useState(defaultQuery);
    const [isFiltered, setIsFiltered] = useState(defaultQuery !== '');
    const [isOpened, setIsOpened] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [activeIndex, setActiveIndex] = useState(null);
    const boxRef = useRef(null);
    const listId = useId();
    const values = value === undefined ? picked : [value].flat();
    const selected = values.flatMap((picked) => options.find((option) => selectValue(option) === picked) ?? []);
    const found = isFiltered ? rankOptions(options, query) : options;
    const single = !multiple && !isFocused && query === '' ? selected[0] : undefined;
    const tags = multiple && showTags ? selected : [];
    const isOpen = open || (isOpened && !disabled);
    const activeOption = isOpened && !loading ? found[activeIndex ?? -1] : undefined;
    function change(next) {
        setPicked(next);
        onChange?.(next);
    }
    function resetQuery() {
        setQuery('');
        setIsFiltered(false);
    }
    function close() {
        setIsOpened(false);
        setActiveIndex(null);
        if (multiple)
            resetQuery();
    }
    function hide() {
        close();
        resetQuery();
    }
    function focusInput() {
        boxRef.current?.querySelector('input')?.focus();
    }
    function clear() {
        change([]);
        resetQuery();
        focusInput();
    }
    function toggle() {
        if (isOpened)
            return close();
        setIsOpened(true);
        focusInput();
    }
    function startEditing() {
        if (isFocused)
            return;
        setIsFocused(true);
        if (!multiple && selected[0] && query === '')
            setQuery(selected[0].label);
    }
    function pick(option) {
        if (!option || option.disabled || disabled || props.readOnly)
            return;
        const picked = selectValue(option);
        if (multiple) {
            change(values.includes(picked) ? values.filter((other) => other !== picked) : [...values, picked]);
        }
        else {
            change([picked]);
            hide();
            setIsFocused(false);
        }
    }
    function handleKeyDown(event) {
        const { key } = event;
        if (props.readOnly)
            return;
        if (key === 'Escape' && isOpened) {
            event.stopPropagation();
            close();
        }
        else if (key === 'Escape' && clearable && selected.length > 0) {
            event.stopPropagation();
            clear();
        }
        else if (key === 'Enter') {
            if (isOpened)
                pick(activeOption);
            else
                setIsOpened(true);
        }
        else if (key === 'Backspace' && query === '' && tags.length > 0) {
            change(values.slice(0, -1));
        }
        else if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(key) || (isOpened && (key === 'Home' || key === 'End'))) {
            if (isOpened)
                setActiveIndex(nextOption(key, activeIndex, found.length));
            setIsOpened(true);
        }
        else
            return;
        event.preventDefault();
    }
    return (_jsxs("div", { className: cn('w-full min-w-0 font-dc text-[16px]/[20px]', className), children: [_jsx(SelectBox, { ref: boxRef, isOpen: isOpen, disabled: disabled, readOnly: props.readOnly, invalid: props['aria-invalid'] === true, showArrow: showArrow, onClear: clearable && selected.length > 0 ? clear : undefined, onToggle: toggle, children: _jsxs("div", { className: cn('relative flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none]', tags.length > 0 && 'p-1', wrapTags && 'flex-wrap'), children: [tags.map((option) => _jsx(SelectTag, { option: option, disabled: disabled, onRemove: () => pick({ ...option, disabled: false }) }, selectValue(option))), single && _jsx(SelectOptionContent, { option: single, showDescription: false, className: "pointer-events-none absolute inset-y-0 right-0 left-1 text-dc-text-strong" }), _jsx("input", { role: "combobox", "aria-label": placeholder, "aria-haspopup": "listbox", "aria-autocomplete": "list", "aria-expanded": isOpen, "aria-controls": isOpen ? listId : undefined, "aria-activedescendant": activeOption ? `${listId}-${activeIndex}` : undefined, autoComplete: "off", disabled: disabled, placeholder: tags.length > 0 || single ? undefined : placeholder, value: query, className: cn(TEXT_INPUT_FIELD_CLASS, 'min-w-[min(12ch,80%)] flex-1 pr-2 pl-3', tags.length > 0 ? 'h-[30px] pl-2' : 'h-[38px]'), onChange: (event) => {
                                setQuery(event.currentTarget.value);
                                setIsFiltered(event.currentTarget.value !== '');
                                onQueryChange?.(event.currentTarget.value);
                                setActiveIndex(null);
                                setIsOpened(true);
                            }, onFocus: startEditing, onClick: () => {
                                startEditing();
                                setIsOpened(!props.readOnly);
                            }, onBlur: () => {
                                setIsFocused(false);
                                hide();
                            }, onKeyDown: handleKeyDown, ...props })] }) }), isOpen && _jsx(SelectList, { id: listId, anchor: open ? undefined : boxRef, options: found, emptyText: isFiltered ? `No results for ‘${query}’` : undefined, selected: values, activeIndex: activeIndex, multiple: multiple, loading: loading, maxVisible: maxVisible, onPick: pick })] }));
}
