'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { useSelectPopover } from '../select/index.js';
import { TEXT_INPUT_BOX_CLASS } from '../text-input/index.js';
const DAY_NAMES = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const WEEKS = 6;
const DAY_STEPS = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
function addDays(date, days) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}
function dayKey(date) {
    return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
}
function monthKey(day) {
    return day.slice(0, 7);
}
/** `2026-12-25` in the local time zone. */
function parseDay(value) {
    const [year, month, day] = (value ?? '').split('-').map(Number);
    return year && month && day ? new Date(year, month - 1, day) : undefined;
}
export function DatePickerCalendar({ value, min = '', max = '9999', onSelect, className, ...props }) {
    const [today] = useState(() => new Date());
    const selected = parseDay(value) ?? today;
    const [month, setMonth] = useState(() => new Date(selected.getFullYear(), selected.getMonth(), 1));
    const [focused, setFocused] = useState(dayKey(selected));
    const [previousValue, setPreviousValue] = useState(value);
    if (value !== previousValue) {
        setPreviousValue(value);
        setMonth(new Date(selected.getFullYear(), selected.getMonth(), 1));
        setFocused(dayKey(selected));
    }
    const gridRef = useRef(null);
    const first = addDays(month, -month.getDay());
    const isAllowed = (key) => key >= min && key <= max;
    const previousMonth = new Date(month.getFullYear(), month.getMonth() - 1, 1);
    const nextMonth = new Date(month.getFullYear(), month.getMonth() + 1, 1);
    const days = Array.from({ length: WEEKS * 7 }, (_, index) => addDays(first, index));
    const isReachable = (key) => isAllowed(key) && monthKey(key) === monthKey(dayKey(month));
    const tabStop = isReachable(focused) ? focused : days.map(dayKey).find(isReachable);
    function handleKeyDown(event) {
        const step = DAY_STEPS[event.key];
        const day = parseDay(tabStop);
        if (!step || !day)
            return;
        event.preventDefault();
        const wanted = dayKey(addDays(day, step));
        const key = wanted < min ? min : wanted > max ? max : wanted;
        const next = parseDay(key) ?? day;
        setMonth(new Date(next.getFullYear(), next.getMonth(), 1));
        setFocused(key);
        requestAnimationFrame(() => gridRef.current?.querySelector('[tabindex="0"]')?.focus());
    }
    return (_jsxs("div", { className: cn('w-fit rounded-[4.8px] border border-dc-border-subtle bg-dc-background-surface-higher p-5 text-center font-dc text-[12.8px] text-dc-text-strong', className), ...props, children: [_jsxs("div", { className: "relative mb-2.5 border-b border-dc-primary-800/30 pb-5 text-[13px]/[20px] font-semibold uppercase dc-light:border-dc-primary-200/20", children: [monthKey(dayKey(previousMonth)) >= monthKey(min) && _jsx(MonthButton, { label: "Previous month", className: "left-0 rotate-180", onClick: () => setMonth(previousMonth) }), month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }), monthKey(dayKey(nextMonth)) <= monthKey(max) && _jsx(MonthButton, { label: "Next month", className: "right-0", onClick: () => setMonth(nextMonth) })] }), _jsx("div", { className: "mb-[18px] flex text-[13px]/[13px] font-medium text-dc-primary-100/60 uppercase dc-light:text-dc-primary-500/60", "aria-hidden": true, children: DAY_NAMES.map((name) => _jsx("span", { className: "w-10", children: name }, name)) }), _jsx("div", { ref: gridRef, className: "grid h-60 w-70 grid-cols-7 grid-rows-[repeat(6,2.5rem)] overflow-hidden rounded-[3px]", onKeyDown: handleKeyDown, children: days.map((day, index) => {
                    const key = dayKey(day);
                    return (_jsx("button", { type: "button", tabIndex: key === tabStop ? 0 : -1, "aria-label": day.toLocaleDateString('en-US', { dateStyle: 'full' }), "aria-pressed": key === value, disabled: !isAllowed(key), className: cn('relative flex cursor-pointer items-start justify-center border-t border-l border-dc-border-subtle leading-10 outline-none enabled:hover:bg-dc-background-brand enabled:hover:text-white focus-visible:inset-ring focus-visible:inset-ring-dc-border-focus', 'disabled:cursor-default disabled:bg-dc-primary-630 disabled:font-medium disabled:text-dc-primary-100/30 dc-light:disabled:bg-black/4 dc-light:disabled:text-black/20', index % 7 === 6 && 'border-r border-r-dc-primary-800 dc-light:border-r-dc-primary-200', index >= days.length - 7 && 'border-b border-b-dc-primary-800 dc-light:border-b-dc-primary-200', day.getMonth() !== month.getMonth() && 'font-medium text-dc-primary-100/30 dc-light:text-dc-primary-500/30', key === dayKey(new Date()) && 'font-bold', key === value && 'after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-dc-background-brand'), onClick: () => {
                            setFocused(key);
                            onSelect?.(key);
                        }, children: day.getDate() }, key));
                }) })] }));
}
function MonthButton({ label, className, onClick }) {
    return (_jsx("button", { type: "button", "aria-label": label, className: cn("dc-focus-ring absolute top-0 size-[18px] cursor-pointer rounded-[2px] border border-dc-primary-800 bg-(image:--dc-image-calendar-arrow) bg-size-[6px_12px] bg-center bg-no-repeat dc-light:border-dc-primary-200 dc-light:bg-(image:--dc-image-calendar-arrow-light)", className), onClick: onClick }));
}
export function DatePicker({ value, defaultValue = '', min, max, disabled, open, onChange, className, ...props }) {
    const [picked, setPicked] = useState(defaultValue);
    const [isOpened, setIsOpened] = useState(false);
    const boxRef = useRef(null);
    const current = value ?? picked;
    const date = parseDay(current)?.toLocaleDateString('en-US', { dateStyle: 'medium' });
    function select(next) {
        if (disabled)
            return;
        setPicked(next);
        setIsOpened(false);
        onChange?.(next);
    }
    const calendar = _jsx(DatePickerCalendar, { className: "shadow-[0_0_0_1px_color-mix(in_srgb,var(--dc-primary-700)_60%,transparent),0_2px_10px_0_var(--dc-opacity-black-20)] dc-light:shadow-[0_0_0_1px_color-mix(in_srgb,var(--dc-primary-300)_30%,transparent),0_2px_10px_0_rgb(0_0_0/.08)]", value: current, min: min, max: max, onSelect: select });
    return (_jsxs("div", { ref: boxRef, className: cn('w-full', className), onBlur: ({ currentTarget, relatedTarget }) => !currentTarget.contains(relatedTarget) && setIsOpened(false), onKeyDown: (event) => {
            if (event.key !== 'Escape' || !isOpened)
                return;
            event.stopPropagation();
            setIsOpened(false);
        }, ...props, children: [_jsxs("button", { type: "button", "aria-label": date ? `Date, ${date}` : 'Date', "aria-haspopup": "dialog", "aria-expanded": open || isOpened, disabled: disabled, className: cn(TEXT_INPUT_BOX_CLASS, 'dc-focus-ring grid min-h-10 cursor-pointer grid-cols-[1fr_auto] gap-2 px-3 py-2 text-left outline-offset-0 disabled:cursor-not-allowed disabled:opacity-50'), onClick: () => setIsOpened(!isOpened), children: [_jsx("span", { className: "min-w-0", children: date }), _jsx(Icon, { name: "calendar", size: 18, className: "text-dc-interactive-icon" })] }), open && _jsx("div", { className: "mt-1", children: calendar }), isOpened && !open && !disabled && _jsx(DatePickerPopover, { anchor: boxRef, children: calendar })] }));
}
function DatePickerPopover({ anchor, children }) {
    const ref = useRef(null);
    useSelectPopover(ref, anchor, undefined, false);
    return _jsx("div", { ref: ref, popover: "manual", tabIndex: -1, className: "fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0", children: children });
}
