'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
/** The box around every field you type in. `aria-invalid` on the field turns it red. */
export const TEXT_INPUT_BOX_CLASS = [
    'relative flex w-full items-center rounded-[8px] border border-dc-input-border bg-dc-input-background font-dc text-[16px]/[20px] text-dc-input-text -outline-offset-2 outline-dc-input-border-active transition-[border-color] duration-100',
    'has-[:is(input,textarea)[readonly]:enabled]:border-dc-input-border-readonly has-[:is(input,textarea):not([readonly]):focus]:border-dc-input-border-active has-[:is(input,textarea):not([readonly]):focus]:outline-2',
    'has-[[aria-invalid=true]]:border-dc-input-border-error has-[[aria-invalid=true]]:bg-dc-input-background-error has-[[aria-invalid=true]]:outline-dc-input-border-error has-[[aria-invalid=true]:not([readonly]):focus]:border-dc-input-border-error has-[[aria-invalid=true]:not([readonly]):enabled]:hover:outline-2',
    'has-[:is(input,textarea):disabled]:cursor-not-allowed has-[:is(input,textarea):disabled]:opacity-50',
].join(' ');
export const TEXT_INPUT_FIELD_CLASS = 'min-w-0 border-0 bg-transparent outline-none placeholder:text-dc-input-placeholder-text placeholder:opacity-100 disabled:cursor-not-allowed';
/** Resetting a form puts the first text back without a change event. */
export function useFormReset(box, onReset) {
    useEffect(() => {
        const form = box.current?.closest('form');
        form?.addEventListener('reset', onReset);
        return () => form?.removeEventListener('reset', onReset);
    });
}
const SIZES = {
    sm: { box: 'min-h-8 text-[14px]/[18px]', slot: 'size-[22px]', input: 'h-[30px]' },
    md: { box: 'min-h-10', slot: 'size-[30px]', input: 'h-[38px]' },
};
export function TextInput({ size = 'md', icon, prefix, onPrefixClick, leading, trailing, clearable, revealable, showCharacterCount, className, type, value, defaultValue, onChange, ...props }) {
    const [typed, setTyped] = useState(String(defaultValue ?? ''));
    const boxRef = useRef(null);
    useFormReset(boxRef, () => setTyped(String(defaultValue ?? '')));
    const [revealed, setRevealed] = useState();
    const countId = useId();
    const { box, slot, input } = SIZES[size];
    const text = String(value ?? typed);
    const isRevealShown = revealable && type === 'password';
    const isRevealed = Boolean(isRevealShown && !props.disabled && revealed);
    if ((!isRevealShown || props.disabled) && revealed !== undefined)
        setRevealed(undefined);
    const hasStart = Boolean(icon ?? prefix ?? leading);
    const isClearShown = clearable && text !== '' && !props.readOnly;
    const hasEnd = Boolean(isRevealShown || isClearShown || trailing);
    const field = (_jsxs("div", { ref: boxRef, className: cn(TEXT_INPUT_BOX_CLASS, 'flex-wrap gap-1', box, hasStart && !onPrefixClick && 'pl-1', hasEnd && 'pr-1', !showCharacterCount && className), children: [icon && _jsx("span", { className: cn('flex shrink-0 items-center justify-center text-dc-input-icon', slot), children: _jsx(Icon, { name: icon, size: 16 }) }), leading && _jsx("span", { className: "flex shrink-0 items-center", children: leading }), prefix && onPrefixClick && _jsx("button", { type: "button", disabled: props.disabled, className: cn('dc-focus-ring flex shrink-0 cursor-pointer items-center rounded-l-[7px] border-r border-dc-border-strong px-3 text-[16px]/[20px] whitespace-nowrap enabled:hover:bg-dc-control-icon-only-background-hover enabled:active:bg-dc-control-icon-only-background-active disabled:cursor-not-allowed', input), onClick: onPrefixClick, children: prefix }), prefix && !onPrefixClick && _jsx("span", { className: "shrink-0 self-baseline pl-1 text-dc-input-placeholder-text", children: prefix }), _jsx("input", { type: isRevealed ? 'text' : type, value: value, defaultValue: defaultValue, className: cn(TEXT_INPUT_FIELD_CLASS, 'min-w-[30%] flex-1 px-3', input, hasStart && 'pl-0', prefix && (onPrefixClick ? 'pl-2' : 'self-baseline'), hasEnd && 'pr-0'), onChange: (event) => {
                    setTyped(event.currentTarget.value);
                    onChange?.(event);
                }, ...props, "aria-required": props['aria-required'] ?? props.required, "aria-describedby": [props['aria-describedby'], showCharacterCount && countId].filter(Boolean).join(' ') || undefined, spellCheck: type === 'password' ? false : props.spellCheck, autoCorrect: props.autoCorrect ?? (type === 'password' ? 'off' : undefined), autoCapitalize: props.autoCapitalize ?? (type === 'password' ? 'off' : undefined) }), isRevealShown && _jsx("span", { "aria-live": "polite", className: "sr-only", children: revealed !== undefined && (isRevealed ? 'Password is visible.' : 'Password is hidden.') }), isRevealShown && _jsx(TextInputButton, { "aria-label": isRevealed ? 'Hide Password' : 'View Password', icon: isRevealed ? 'eye-slash' : 'eye', size: size, disabled: props.disabled, onClick: () => setRevealed(!isRevealed) }), !isRevealShown && isClearShown && (_jsx("button", { type: "button", "aria-label": "Clear", disabled: props.disabled, className: cn('dc-focus-ring flex shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-dc-icon-subtle enabled:hover:text-dc-icon-strong disabled:cursor-not-allowed', slot), onClick: clearInput, children: _jsx(Icon, { name: "circle-x", size: 16 }) })), !isRevealShown && !isClearShown && trailing && _jsx("span", { className: "flex shrink-0 items-center", children: trailing })] }));
    if (!showCharacterCount)
        return field;
    return (_jsxs("div", { className: cn('w-full', className), children: [field, _jsx(TextInputCount, { id: countId, text: text, maxLength: props.maxLength })] }));
}
export function TextInputCount({ text, maxLength, id }) {
    const remaining = maxLength === undefined ? undefined : maxLength - text.length;
    return (_jsxs(_Fragment, { children: [_jsxs("p", { id: maxLength === undefined ? id : undefined, "aria-hidden": maxLength !== undefined, className: "mt-1 text-right text-[12px]/[16px] text-dc-text-subtle tabular-nums", children: [text.length, maxLength !== undefined && ` / ${maxLength}`] }), remaining !== undefined && (_jsxs(_Fragment, { children: [_jsxs("span", { id: id, className: "sr-only", children: ["Character count, ", remaining, " ", remaining === 1 ? 'character' : 'characters', " remaining"] }), _jsx("span", { "aria-live": "assertive", className: "sr-only", children: remaining <= 0 && 'Character limit reached' })] }))] }));
}
/** React only notices a new value when it comes from the browser's own setter. */
function clearInput({ currentTarget }) {
    const input = currentTarget.parentElement?.querySelector(':scope > input');
    if (!input)
        return;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, '');
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.focus();
}
export function TextInputButton({ icon, label, size = 'md', className, ...props }) {
    const button = (_jsx("button", { type: "button", "aria-label": label, className: cn('dc-focus-ring flex shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-transparent text-dc-icon-strong enabled:hover:border-dc-control-icon-only-border-hover enabled:hover:bg-dc-control-icon-only-background-hover enabled:active:bg-dc-control-icon-only-background-active disabled:cursor-not-allowed', size === 'md' ? 'size-8' : 'size-6', className), ...props, children: _jsx(Icon, { name: icon, size: size === 'md' ? 16 : 12 }) }));
    return label ? _jsx(Tooltip, { label: label, children: button }) : button;
}
