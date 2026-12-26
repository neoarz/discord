'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef } from 'react';
import { cn } from '../utils.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
import { Spinner } from '../spinner/index.js';
export function selectValue({ value, label }) {
    return value ?? label;
}
const SPACING = 4;
const HEADING_HEIGHT = 26;
const FRAME_HEIGHT = 10;
function listHeight(options, maxVisible) {
    const shown = options.slice(0, maxVisible);
    const headings = shown.filter(({ group }, index) => group && group !== shown[index - 1]?.group).length;
    return shown.reduce((height, { description }) => height + (description ? 44 : 40), headings * HEADING_HEIGHT + FRAME_HEIGHT);
}
export function useSelectPopover(ref, anchor, content, matchWidth = true) {
    useLayoutEffect(() => {
        const popover = ref.current;
        const target = anchor?.current;
        if (!popover || !target)
            return;
        // The top layer is never clipped by a page that scrolls.
        popover.showPopover();
        const place = () => {
            const { left, top, bottom, width } = target.getBoundingClientRect();
            if (matchWidth)
                popover.style.width = `${width}px`;
            const above = top - SPACING - popover.offsetHeight;
            const isBelow = bottom + SPACING + popover.offsetHeight <= window.innerHeight || above < 0;
            popover.style.left = `${Math.max(0, Math.min(left, window.innerWidth - popover.offsetWidth))}px`;
            popover.style.top = `${isBelow ? bottom + SPACING : above}px`;
        };
        place();
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, true);
        return () => {
            window.removeEventListener('resize', place);
            window.removeEventListener('scroll', place, true);
        };
    }, [ref, anchor, content, matchWidth]);
}
export function SelectList({ id, options, selected, activeIndex, usesMouse, multiple, maxVisible = 5, emptyText = 'No items to show', loading, anchor, onPick }) {
    const ref = useRef(null);
    useSelectPopover(ref, anchor, options);
    useLayoutEffect(() => {
        if (activeIndex !== null)
            ref.current?.querySelector('[data-active]')?.scrollIntoView({ block: 'nearest' });
    }, [activeIndex]);
    return (_jsxs("div", { ref: ref, id: id, popover: anchor ? 'manual' : undefined, role: "listbox", "aria-multiselectable": multiple, className: cn('flex-col rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher p-1 font-dc text-[16px]/[20px] text-dc-text-strong shadow-[0_2px_8px_0_rgb(0_0_0/0.16)]', anchor ? 'fixed inset-auto m-0 open:flex origin-top transition-[opacity,scale] duration-100 starting:scale-y-96 starting:opacity-50' : 'relative mt-1 flex'), style: { maxHeight: options.length > 0 && !loading ? listHeight(options, maxVisible) : undefined }, onMouseDown: (event) => event.preventDefault(), children: [loading && _jsx("div", { className: "flex h-10 items-center justify-center", children: _jsx(Spinner, { type: "pulsing-ellipsis" }) }), !loading && options.length === 0 && _jsx("div", { className: "box-content flex min-h-10 items-center justify-center p-2 font-medium wrap-anywhere text-dc-text-muted italic", children: emptyText }), !loading && options.length > 0 && _jsx("div", { className: "dc-scrollbar-thin min-h-0 overflow-x-hidden overflow-y-auto", children: options.map((option, index) => {
                    const isSelected = selected.includes(selectValue(option));
                    return (_jsxs("div", { role: "presentation", children: [option.group && option.group !== options[index - 1]?.group && _jsx("div", { className: "p-1 pl-2 text-[14px]/[18px] font-semibold text-dc-text-muted", children: option.group }), _jsxs("button", { type: "button", role: "option", id: `${id}-${index}`, tabIndex: -1, "aria-selected": isSelected, "data-active": index === activeIndex || undefined, disabled: option.disabled, className: cn('flex w-full cursor-pointer rounded-[4px] text-left transition-[background-color] duration-50 ease-in hover:duration-150 hover:ease-out enabled:hover:bg-dc-background-mod-normal disabled:cursor-not-allowed disabled:opacity-50', !usesMouse && 'enabled:data-active:bg-dc-background-mod-normal'), onClick: () => onPick(option), children: [_jsx(SelectOptionContent, { option: option, className: "min-h-10" }), _jsx("span", { className: "flex min-w-6 shrink-0 items-center justify-center p-1", children: multiple ? _jsx(OptionCheckbox, { isChecked: isSelected }) : isSelected && _jsx(Icon, { name: "checkmark-small-bold", size: 20 }) })] })] }, selectValue(option)));
                }) })] }));
}
function OptionCheckbox({ isChecked }) {
    return (_jsx("span", { className: cn('flex size-5 items-center justify-center rounded-[4px] border', isChecked ? 'border-dc-checkbox-border-selected bg-dc-background-brand text-white' : 'border-dc-checkbox-border bg-dc-checkbox-background'), children: isChecked && _jsx(Icon, { name: "checkmark-small-bold", size: 18 }) }));
}
export function SelectOptionContent({ option: { label, category, description, icon, emoji, avatar, image, trailing }, showDescription = true, className }) {
    const picture = avatar ?? image;
    if (category) {
        return (_jsx("span", { className: cn('flex min-w-0 flex-1 items-center pl-3', className), children: _jsxs("span", { className: "flex min-w-0 items-baseline", children: [icon && _jsx(Icon, { name: icon, size: 16, className: "shrink-0 self-center opacity-30" }), _jsx("span", { className: "mx-1 truncate font-normal", children: label }), _jsx("span", { className: "ml-2 min-w-12 truncate text-[14px]/[16px] font-medium text-dc-input-placeholder-text", children: category })] }) }));
    }
    return (_jsxs("span", { className: cn('flex min-w-0 flex-1 items-center gap-1 py-[3px] pr-1 pl-2', className), children: [(icon || emoji || picture) && (_jsxs("span", { className: "-ml-2 flex size-8 shrink-0 items-center justify-center text-dc-icon-subtle", children: [icon && _jsx(Icon, { name: icon, size: 20 }), emoji && _jsx(Emoji, { value: emoji, className: "size-6" }), picture && _jsx("img", { src: picture, alt: "", className: cn('size-6 object-contain', avatar && 'rounded-full bg-black object-cover') })] })), _jsxs("span", { className: "min-w-0 flex-1", children: [_jsx("span", { className: "block truncate", children: label }), showDescription && description && _jsx("span", { className: "block truncate text-[14px]/[18px] text-dc-text-subtle", children: description })] }), trailing && _jsx("span", { className: "flex shrink-0 items-center text-[14px]/[18px] text-dc-text-subtle", children: trailing })] }));
}
export function SelectBox({ ref, isOpen, disabled, readOnly, invalid, showArrow = true, onClear, onToggle, children }) {
    return (_jsxs("div", { ref: ref, className: cn('relative flex min-h-10 w-full items-stretch rounded-[8px] border border-dc-input-border bg-dc-input-background text-dc-input-text -outline-offset-2 outline-dc-input-border-active transition-[border-color] duration-100', invalid && 'border-dc-input-border-error bg-dc-input-background-error outline-dc-input-border-error', readOnly && 'border-dc-input-border-readonly', disabled && 'cursor-not-allowed opacity-50', !disabled && !readOnly && ['focus-within:outline-2', invalid ? 'hover:outline-2' : 'focus-within:border-dc-input-border-active', isOpen && 'outline-2']), children: [children, onClear && !disabled && !readOnly && (_jsx("button", { type: "button", "aria-label": "Clear", className: "relative flex cursor-pointer items-center px-1 text-dc-icon-subtle outline-none hover:text-dc-icon-strong focus-visible:text-dc-icon-strong", onClick: onClear, children: _jsx(Icon, { name: "circle-x", size: 16 }) })), showArrow && _jsx("button", { type: "button", "aria-hidden": true, tabIndex: -1, disabled: disabled || readOnly, className: "relative flex w-9 shrink-0 cursor-pointer items-center justify-center pr-1 text-dc-icon-strong disabled:cursor-not-allowed", onMouseDown: (event) => event.preventDefault(), onClick: onToggle, children: _jsx(Icon, { name: "chevron-large-down", size: 20, className: cn('transition-transform duration-200 ease-out', isOpen && 'rotate-x-180') }) })] }));
}
export function nextOption(key, index, count) {
    if (count === 0)
        return null;
    const last = count - 1;
    switch (key) {
        case 'ArrowDown': return index === null ? 0 : Math.min(index + 1, last);
        case 'ArrowUp': return index === null ? 0 : Math.max(index - 1, 0);
        case 'PageDown': return index === null ? 0 : Math.min(index + 10, last);
        case 'PageUp': return index === null ? 0 : Math.max(index - 10, 0);
        case 'Home': return 0;
        case 'End': return last;
        default: return index;
    }
}
