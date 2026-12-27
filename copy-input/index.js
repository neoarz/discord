'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { cn, copyText } from '../utils.js';
import { Button } from '../button/index.js';
const STATES = {
    default: { box: 'border-dc-input-border bg-dc-input-background', variant: 'secondary' },
    copied: { box: 'border-dc-text-feedback-positive bg-dc-background-feedback-mod-positive', variant: 'success' },
    failed: { box: 'border-dc-text-feedback-critical bg-dc-background-feedback-mod-critical', variant: 'danger' },
};
export function CopyInput({ value, label = 'Copy', copiedLabel = 'Copied', variant, state, hiddenText, disabled, onCopy, className, ...props }) {
    const [result, setResult] = useState();
    const [isPressed, setIsPressed] = useState(false);
    const shown = state ?? result ?? 'default';
    const [previous, setPrevious] = useState(value);
    if (previous !== value) {
        setPrevious(value);
        setResult(undefined);
    }
    const request = useRef({ attempt: 0 });
    useEffect(() => {
        const pending = request.current;
        return () => {
            pending.attempt++;
            clearTimeout(pending.timer);
        };
    }, [value]);
    async function copy() {
        const pending = request.current;
        const attempt = ++pending.attempt;
        clearTimeout(pending.timer);
        onCopy?.(value);
        const next = await copyText(value).then(() => 'copied', () => 'failed');
        if (pending.attempt !== attempt)
            return;
        setResult(next);
        pending.timer = setTimeout(() => setResult(undefined), 1000);
    }
    return (_jsxs("div", { className: cn('flex h-10 overflow-hidden rounded-[8px] border font-dc text-[16px]/[20px] text-dc-text transition-[border-color] duration-200 ease-in-out outline-offset-0', !isPressed && 'has-[input:focus-visible]:outline-4 has-[input:focus-visible]:outline-dc-focus-ring', STATES[shown].box, disabled && 'cursor-not-allowed', className), children: [_jsxs("span", { className: cn('relative mr-2.5 flex min-w-0 flex-1', disabled && 'opacity-50'), onPointerDown: () => setIsPressed(true), onBlur: () => setIsPressed(false), children: [_jsx("input", { readOnly: true, value: value, className: cn('min-w-0 flex-1 truncate bg-transparent pl-2.5 outline-none', disabled && 'cursor-not-allowed', hiddenText !== undefined && 'invisible'), onClick: ({ currentTarget }) => currentTarget.select(), ...props }), hiddenText !== undefined && _jsx("span", { className: "absolute inset-0 truncate py-2.5 pl-2.5", children: hiddenText })] }), _jsx("span", { role: "status", className: "sr-only", children: shown === 'copied' && copiedLabel }), _jsx(Button, { variant: shown === 'default' ? (variant ?? 'secondary') : STATES[shown].variant, size: "sm", disabled: disabled, className: "my-1 mr-1 h-auto min-w-0 rounded-[4px] px-5 leading-4", onClick: copy, children: shown === 'copied' ? copiedLabel : label })] }));
}
