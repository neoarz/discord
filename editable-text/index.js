'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState } from 'react';
import { cn } from '../utils.js';
const FIELD_CLASS = 'absolute inset-y-0.5 left-0 w-full resize-none overflow-hidden border-0 bg-transparent px-[7px] py-px text-ellipsis outline-none [font:inherit] placeholder:text-dc-text-muted placeholder:italic placeholder:opacity-100 not-focus:cursor-pointer read-only:cursor-default disabled:cursor-not-allowed';
export function EditableText({ value, defaultValue = '', multiline, fitContent, trailing, hovered, onChange, onCommit, className, ...props }) {
    const [typed, setTyped] = useState(defaultValue);
    const saved = useRef('');
    const text = value ?? typed;
    function change(next) {
        setTyped(next);
        onChange?.(next);
    }
    function commit() {
        if (text === saved.current)
            return;
        saved.current = text;
        onCommit?.(text);
    }
    function handleKeyDown(event) {
        if (event.nativeEvent.isComposing || props.readOnly)
            return;
        if (event.key === 'Enter' && !multiline)
            commit();
        else if (event.key === 'Escape')
            change(saved.current);
        else
            return;
        event.preventDefault();
        event.stopPropagation();
    }
    const field = {
        ...props,
        value: text,
        className: cn(FIELD_CLASS, multiline ? 'wrap-break-word whitespace-pre-wrap' : 'whitespace-pre', Boolean(trailing) && 'w-[calc(100%-42px)]'),
        onChange: ({ currentTarget }) => change(currentTarget.value),
        onFocus: ({ currentTarget }) => {
            saved.current = currentTarget.value;
        },
        onBlur: commit,
        onKeyDown: handleKeyDown,
    };
    return (_jsxs("div", { "data-discord-hovered": hovered || undefined, className: cn('group/editable relative -my-[3px] box-border flex min-w-0 gap-1.5 rounded-[8px] py-[3px] font-dc text-[14px]/[18px] text-dc-text -outline-offset-1 outline-dc-border-strong transition-[background-color] duration-200', props.disabled && 'cursor-not-allowed opacity-50', props.readOnly && 'outline-1 outline-dc-input-border-readonly', !props.disabled && !props.readOnly && 'dc-hover:bg-dc-input-background dc-hover:outline-1', 'has-[:is(input,textarea):focus]:bg-dc-input-background has-[:is(input,textarea):focus]:outline-2 has-[:is(input,textarea):focus]:-outline-offset-2 has-[:is(input,textarea):focus]:outline-dc-input-border-active', 'has-aria-invalid:bg-dc-input-background-error has-aria-invalid:outline-1 has-aria-invalid:outline-dc-input-border-error', fitContent ? 'w-fit max-w-full' : 'w-full', className), children: [multiline ? _jsx("textarea", { rows: 1, ...field }) : _jsx("input", { type: "text", ...field }), _jsxs("span", { "aria-hidden": true, className: cn('invisible min-w-0 flex-1 overflow-hidden px-[7px]', multiline ? 'wrap-break-word whitespace-pre-wrap' : 'whitespace-pre', text === '' && 'italic'), children: [text || props.placeholder, '\u200b'] }), trailing && _jsx("span", { className: "z-1 mr-1 flex shrink-0 items-center opacity-0 transition-opacity duration-50 ease-in group-focus-within/editable:opacity-100 group-dc-hover/editable:opacity-100", children: trailing })] }));
}
