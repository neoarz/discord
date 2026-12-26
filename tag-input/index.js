'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
const MIN_HEIGHT = 100;
export function TagInput({ value, defaultValue = [], invalidValues = [], maxValues, placeholder, disabled, onChange, className, ...props }) {
    const [picked, setPicked] = useState(defaultValue);
    const [draft, setDraft] = useState('');
    const [height, setHeight] = useState(MIN_HEIGHT);
    const words = value ?? picked;
    const isLocked = disabled || props.readOnly;
    function change(next) {
        setPicked(next);
        onChange?.(next);
    }
    function add(added) {
        change([...words, ...added].slice(0, maxValues));
    }
    function addDraft() {
        if (!draft.trim())
            return;
        add([draft]);
        setDraft('');
    }
    function handlePaste(event) {
        const lines = event.clipboardData.getData('text').split(/[\n\t\r\f\v]/).map((line) => line.trim()).filter(Boolean);
        if (lines.length < 2 || isLocked)
            return;
        event.preventDefault();
        add(lines);
    }
    function handleKeyDown(event) {
        if (isLocked)
            return;
        if ((event.key === 'Enter' || event.key === 'Tab') && draft.trim())
            addDraft();
        else if (event.key === 'Backspace' && draft === '')
            change(words.slice(0, -1));
        else
            return;
        event.preventDefault();
    }
    function resize({ currentTarget, clientY, pointerId, buttons, type }) {
        if (buttons !== 1)
            return;
        if (type === 'pointerdown')
            currentTarget.setPointerCapture(pointerId);
        const top = currentTarget.parentElement?.getBoundingClientRect().top ?? 0;
        setHeight(Math.max(MIN_HEIGHT, clientY - top));
    }
    return (_jsxs("div", { style: { minHeight: height }, className: cn('relative block w-full cursor-text rounded-[4px] border border-dc-background-surface-high bg-dc-background-base-lowest p-2 font-dc-mono text-[12px]/[16px] text-dc-text has-focus-visible:outline-4 has-focus-visible:outline-dc-focus-ring has-disabled:cursor-not-allowed has-disabled:opacity-50', className), onClick: ({ currentTarget }) => currentTarget.querySelector('input')?.focus(), children: [_jsxs("span", { className: "flex flex-col items-start gap-1", children: [words.map((word, index) => (_jsxs("span", { className: cn('flex max-w-[min(100%,524px)] items-center rounded-[8px] border-2', invalidValues.includes(word) ? 'border-dc-background-feedback-mod-critical bg-dc-background-surface-high text-dc-interactive-text-active' : 'border-transparent bg-dc-background-mod-subtle'), children: [_jsx("span", { className: "truncate p-1", children: _jsx("span", { className: cn(invalidValues.includes(word) && 'bg-dc-background-feedback-mod-critical'), children: word }) }), _jsx("button", { type: "button", "aria-label": "Remove", disabled: isLocked, className: "flex shrink-0 cursor-pointer items-center self-stretch rounded-[4px] px-[3px] text-dc-text -outline-offset-2 outline-dc-border-focus focus-visible:outline-2", onClick: () => change(words.filter((_, other) => other !== index)), children: _jsx(Icon, { name: "x-small", size: 12 }) })] }, index))), _jsx("input", { value: draft, placeholder: words.length === 0 ? placeholder : undefined, disabled: disabled, className: "w-full min-w-[100px] border-2 border-transparent bg-transparent p-[3px] outline-none placeholder:text-dc-input-placeholder-text placeholder:opacity-100", onChange: ({ currentTarget }) => setDraft(currentTarget.value), onKeyDown: handleKeyDown, onPaste: handlePaste, onBlur: addDraft, ...props })] }), _jsx("span", { className: "absolute inset-x-0 bottom-0 z-1 h-2 cursor-ns-resize touch-none", onPointerDown: resize, onPointerMove: resize }), maxValues && _jsx("span", { className: "absolute right-2 bottom-2 font-dc text-dc-text-muted", children: `${words.length}/${maxValues}` })] }));
}
