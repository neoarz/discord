'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { useSelectPopover } from '../select/index.js';
import { TEXT_INPUT_BOX_CLASS } from '../text-input/index.js';
const DAY_NAMES = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const WEEKS = 6;
const DAY_STEPS = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
const MONTH_STEPS = { PageUp: -1, PageDown: 1, Home: -12, End: 12 };
function addMonths(day, months) {
    const last = new Date(day.getFullYear(), day.getMonth() + months + 1, 0);
    return new Date(last.getFullYear(), last.getMonth(), Math.min(day.getDate(), last.getDate()));
}
function addDays(date, days) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}
function dayKey(date) {
    return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
}
function monthKey(day) {
    return day.slice(0, 7);
}
/** `Friday, December 25th, 2026`. */
function dayName(day) {
    const date = day.getDate();
    const suffix = (date > 10 && date < 14 ? undefined : ['st', 'nd', 'rd'][(date % 10) - 1]) ?? 'th';
    return day.toLocaleDateString('en-US', { dateStyle: 'full' }).replace(`${date},`, `${date}${suffix},`);
}
/** `2026-12-25` in the local time zone. */
function parseDay(value) {
    const [year, month, day] = (value ?? '').split('-').map(Number);
    return year && month && day ? new Date(year, month - 1, day) : undefined;
}
export function DatePickerCalendar({ value, min = '', max = '9999', onSelect, className, ...props }) {
    const [today] = useState(() => new Date());
    const selected = parseDay(value) ?? today;
    const selectedKey = dayKey(selected);
    const [shown, setShown] = useState(selected);
    const month = new Date(shown.getFullYear(), shown.getMonth(), 1);
    const [focused, setFocused] = useState(dayKey(selected));
    const [previousValue, setPreviousValue] = useState(value);
    if (value !== previousValue) {
        setPreviousValue(value);
        setShown(selected);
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
    function changeMonth(months) {
        const next = addMonths(shown, months);
        setShown(next);
        if (isAllowed(dayKey(next)))
            setFocused(dayKey(next));
    }
    function handleKeyDown(event) {
        const step = DAY_STEPS[event.key];
        const months = MONTH_STEPS[event.key];
        const day = parseDay(tabStop);
        if (!day || (!step && !months))
            return;
        event.preventDefault();
        const next = step ? addDays(day, step) : addMonths(day, months ?? 0);
        if (!isAllowed(dayKey(next)))
            return;
        setShown(next);
        setFocused(dayKey(next));
        requestAnimationFrame(() => gridRef.current?.querySelector('[tabindex="0"]')?.focus());
    }
    return (_jsxs("div", { className: cn('w-fit rounded-[4.8px] border border-dc-border-subtle bg-dc-background-surface-higher p-5 text-center font-dc text-[12.8px] text-dc-text-strong', className), ...props, children: [_jsxs("div", { className: "relative mb-2.5 border-b border-dc-primary-800/30 pb-5 text-[13px]/[20px] font-semibold uppercase dc-light:border-dc-primary-200/20", children: [monthKey(dayKey(previousMonth)) >= monthKey(min) && _jsx(MonthButton, { label: "Previous Month", className: "left-0 rotate-180", onClick: () => changeMonth(-1) }), month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }), monthKey(dayKey(nextMonth)) <= monthKey(max) && _jsx(MonthButton, { label: "Next Month", className: "right-0", onClick: () => changeMonth(1) })] }), _jsx("div", { className: "mb-[18px] flex text-[13px]/[13px] font-medium text-dc-primary-100/60 uppercase dc-light:text-dc-primary-500/60", "aria-hidden": true, children: DAY_NAMES.map((name) => _jsx("span", { className: "w-10", children: name }, name)) }), _jsx("div", { ref: gridRef, className: "grid h-60 w-70 grid-cols-7 grid-rows-[repeat(6,2.5rem)] overflow-hidden rounded-[3px]", onKeyDown: handleKeyDown, children: days.map((day, index) => {
                    const key = dayKey(day);
                    const isOutside = day.getMonth() !== month.getMonth();
                    return (_jsx("button", { type: "button", tabIndex: key === tabStop ? 0 : -1, "aria-label": `${isAllowed(key) ? 'Choose' : 'Not available'} ${dayName(day)}`, "aria-pressed": key === selectedKey, disabled: !isAllowed(key), className: cn('relative flex cursor-pointer items-start justify-center border-t border-l border-dc-border-subtle leading-10 outline-none enabled:hover:bg-dc-background-brand focus-visible:inset-ring focus-visible:inset-ring-dc-border-focus', 'disabled:cursor-default disabled:bg-dc-primary-630 disabled:font-medium disabled:text-dc-primary-100/30 dc-light:disabled:bg-black/4 dc-light:disabled:text-black/20', index % 7 === 6 && 'border-r border-r-dc-primary-800 dc-light:border-r-dc-primary-200', index >= days.length - 7 && 'border-b border-b-dc-primary-800 dc-light:border-b-dc-primary-200', key === focused && key !== selectedKey && 'enabled:bg-dc-background-brand', isOutside ? 'font-medium text-dc-primary-100/30 dc-light:text-dc-primary-500/30' : ['enabled:hover:text-white', key === dayKey(today) && 'font-bold', key === focused && key !== selectedKey && 'enabled:text-white'], key === selectedKey && 'after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-dc-background-brand'), onClick: () => {
                            setFocused(key);
                            onSelect?.(key);
                        }, children: day.getDate() }, key));
                }) })] }));
}
function MonthButton({ label, className, onClick }) {
    return (_jsx("button", { type: "button", "aria-label": label, className: cn("dc-focus-ring absolute top-0 size-[18px] cursor-pointer rounded-[2px] border border-dc-primary-800 bg-(image:--dc-image-calendar-arrow) bg-size-[6px_12px] bg-center bg-no-repeat dc-light:border-dc-primary-200 dc-light:bg-(image:--dc-image-calendar-arrow-light)", className), onClick: onClick }));
}
export function DatePicker({ value, defaultValue = '', min, max, disabled, open, required, onChange, className, onBlur, onKeyDown, id, 'aria-labelledby': labelledBy, 'aria-label': label, 'aria-describedby': describedBy, 'aria-errormessage': errorId, 'aria-invalid': invalid, 'aria-required': ariaRequired, ...props }) {
    const [picked, setPicked] = useState(defaultValue);
    const [isOpened, setIsOpened] = useState(false);
    const boxRef = useRef(null);
    const trigger = useRef(null);
    const dialogId = useId();
    const dateId = useId();
    const expanded = Boolean(open || (isOpened && !disabled));
    const current = value ?? picked;
    const date = parseDay(current)?.toLocaleDateString('en-US', { dateStyle: 'medium' });
    function select(next) {
        if (disabled)
            return;
        setPicked(next);
        setIsOpened(false);
        trigger.current?.focus();
        onChange?.(next);
    }
    const calendar = _jsx(DatePickerCalendar, { className: "shadow-[0_0_0_1px_color-mix(in_srgb,var(--dc-primary-700)_60%,transparent),0_2px_10px_0_var(--dc-opacity-black-20)] dc-light:shadow-[0_0_0_1px_color-mix(in_srgb,var(--dc-primary-300)_30%,transparent),0_2px_10px_0_rgb(0_0_0/.08)]", value: current, min: min, max: max, onSelect: select });
    return (_jsxs("div", { ref: boxRef, className: cn('w-full', className), onBlur: (event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
                setIsOpened(false);
            onBlur?.(event);
        }, onKeyDown: (event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented || disabled)
                return;
            if (event.key === 'ArrowDown' && !expanded) {
                event.preventDefault();
                setIsOpened(true);
            }
            else if (event.key === 'Escape' && isOpened) {
                event.preventDefault();
                event.stopPropagation();
                setIsOpened(false);
                trigger.current?.focus();
            }
        }, ...props, children: [_jsxs("button", { ref: trigger, type: "button", role: "combobox", id: id, "aria-label": label ?? (date ? `Date, ${date}` : 'Date'), "aria-labelledby": labelledBy && date ? `${labelledBy} ${dateId}` : labelledBy, "aria-describedby": describedBy, "aria-errormessage": errorId, "aria-invalid": invalid, "aria-required": ariaRequired ?? required, "aria-controls": expanded ? dialogId : undefined, "aria-haspopup": "dialog", "aria-expanded": expanded, disabled: disabled, className: cn(TEXT_INPUT_BOX_CLASS, 'dc-focus-ring grid min-h-10 cursor-pointer grid-cols-[1fr_auto] gap-2 px-3 py-2 text-left outline-offset-0 disabled:cursor-not-allowed disabled:opacity-50'), onClick: () => setIsOpened(!isOpened), children: [_jsx("span", { id: dateId, className: "min-w-0", children: date }), _jsx(Icon, { name: "calendar", size: 18, className: "text-dc-interactive-icon" })] }), open && _jsx("div", { id: dialogId, role: "dialog", "aria-label": "Date", className: "mt-2", children: calendar }), isOpened && !open && !disabled && _jsx(DatePickerPopover, { id: dialogId, anchor: boxRef, children: calendar })] }));
}
function DatePickerPopover({ id, anchor, children }) {
    const ref = useRef(null);
    useSelectPopover(ref, anchor, undefined, false, 8);
    useLayoutEffect(() => {
        const panel = ref.current;
        const selected = panel?.querySelector('button[tabindex="0"]');
        (selected ?? panel)?.focus({ preventScroll: true });
        if (!panel || !anchor.current)
            return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            panel.animate({ opacity: [0, 1] }, { duration: 80, easing: 'ease-out' });
        else
            panel.animate({ translate: [panel.offsetTop < anchor.current.getBoundingClientRect().top ? '0 -10px' : '0 10px', '0 0'] }, { duration: 200, easing: 'ease-out' });
    }, [anchor]);
    function contain(event) {
        if (event.key !== 'Tab')
            return;
        const buttons = [...event.currentTarget.querySelectorAll('button:enabled:not([tabindex="-1"])')];
        const first = buttons[0];
        const last = buttons.at(-1);
        if (event.shiftKey ? event.target === first : event.target === last) {
            event.preventDefault();
            (event.shiftKey ? last : first)?.focus();
        }
    }
    return _jsx("div", { ref: ref, id: id, role: "dialog", "aria-modal": true, "aria-label": "Date", popover: "manual", tabIndex: -1, onKeyDown: contain, className: "fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0", children: children });
}
