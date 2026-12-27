'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { TEXT_INPUT_BOX_CLASS } from '../text-input/index.js';
export function FileUpload({ placeholder = 'Choose a file', buttonLabel = 'Browse', defaultFileNames = [], disabled, onSelect, onChange, onClick, className, ...props }) {
    const [names, setNames] = useState(defaultFileNames);
    return (_jsxs("div", { className: cn(TEXT_INPUT_BOX_CLASS, 'group/upload grid min-h-10 grid-cols-[auto_1fr_auto] gap-2 pr-1 pl-2 focus-within:has-focus-visible:outline-2', className), children: [_jsx(Icon, { name: "upload", size: 18, className: "text-dc-interactive-text" }), _jsx("span", { className: cn('truncate', names.length > 0 ? 'text-dc-text' : 'text-dc-text-muted'), children: names.length > 0 ? names.join(', ') : placeholder }), _jsx("span", { className: "flex h-8 min-w-15 items-center justify-center rounded-[8px] border border-dc-control-secondary-border bg-dc-control-secondary-background px-[11px] text-[14px]/[18px] font-medium text-dc-control-secondary-text group-has-enabled/upload:group-hover/upload:bg-dc-control-secondary-background-hover group-has-enabled/upload:group-active/upload:bg-dc-control-secondary-background-active", children: buttonLabel }), _jsx("input", { type: "file", "aria-label": placeholder, disabled: disabled, className: "absolute inset-0 cursor-pointer opacity-0 file:cursor-pointer disabled:cursor-not-allowed", onClick: (event) => {
                    onClick?.(event);
                    if (event.defaultPrevented)
                        return;
                    // Empty, the field also reports the same file again. A cancelled choice gets its files back.
                    const input = event.currentTarget;
                    const chosen = new DataTransfer();
                    for (const file of input.files ?? [])
                        chosen.items.add(file);
                    input.value = '';
                    input.addEventListener('cancel', () => { input.files = chosen.files; }, { once: true });
                }, onChange: (event) => {
                    const files = [...(event.currentTarget.files ?? [])];
                    setNames(files.map(({ name }) => name));
                    onSelect?.(files);
                    onChange?.(event);
                }, ...props })] }));
}
