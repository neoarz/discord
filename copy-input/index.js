'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
const STATES = {
    default: { box: 'border-dc-input-border bg-dc-input-background', variant: 'secondary' },
    copied: { box: 'border-dc-text-feedback-positive bg-dc-background-feedback-mod-positive', variant: 'success' },
    failed: { box: 'border-dc-text-feedback-critical bg-dc-background-feedback-mod-critical', variant: 'danger' },
};
export function CopyInput({ value, label = 'Copy', copiedLabel = 'Copied', variant, state, hiddenText, disabled, onCopy, className, ...props }) {
    const [result, setResult] = useState();
    const shown = state ?? result ?? 'default';
    async function copy() {
        onCopy?.(value);
        try {
            await navigator.clipboard.writeText(value);
            setResult('copied');
        }
        catch {
            setResult('failed');
        }
    }
    return (_jsxs("div", { className: cn('flex h-10 overflow-hidden rounded-[8px] border font-dc text-[16px]/[20px] text-dc-text transition-[border-color] duration-200 ease-in-out outline-offset-0 has-[input:focus-visible]:outline-4 has-[input:focus-visible]:outline-dc-focus-ring', STATES[shown].box, className), onMouseLeave: () => setResult(undefined), children: [_jsxs("span", { className: "relative mr-2.5 flex min-w-0 flex-1", children: [_jsx("input", { readOnly: true, value: value, disabled: disabled, className: cn('min-w-0 flex-1 truncate bg-transparent pl-2.5 outline-none disabled:cursor-not-allowed disabled:opacity-50', hiddenText !== undefined && 'invisible'), onClick: ({ currentTarget }) => currentTarget.select(), ...props }), hiddenText !== undefined && _jsx("span", { className: cn('absolute inset-0 truncate py-2.5 pl-2.5', disabled && 'opacity-50'), children: hiddenText })] }), _jsx("span", { role: "status", className: "sr-only", children: shown === 'copied' && copiedLabel }), _jsx(Button, { variant: shown === 'default' ? (variant ?? 'secondary') : STATES[shown].variant, size: "sm", disabled: disabled, className: "my-1 mr-1 h-auto min-w-0 rounded-[4px] px-5 leading-4", onClick: copy, children: shown === 'copied' ? copiedLabel : label })] }));
}
