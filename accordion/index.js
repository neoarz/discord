'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
export function Accordion({ title, description, icon, trailing, variant = 'filled', open, defaultOpen = false, onToggle, className, children, ...props }) {
    const [isOpened, setIsOpened] = useState(defaultOpen);
    const isOpen = open ?? isOpened;
    const id = useId();
    const isCard = variant === 'card';
    return (_jsxs("div", { className: cn('min-w-0 rounded-[8px] font-dc', isCard && 'border border-dc-border-subtle bg-dc-background-surface-high', className), ...props, children: [_jsxs("div", { className: cn('relative flex justify-between rounded-[8px]', !isCard && isOpen && 'rounded-b-none', isCard ? 'items-start gap-4 p-4' : 'items-center gap-3 bg-dc-background-mod-subtle p-3'), children: [_jsxs("button", { type: "button", id: `${id}-title`, "aria-expanded": isOpen, "aria-controls": id, className: "flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left outline-none after:absolute after:inset-0 after:rounded-[8px] focus-visible:after:outline-4 focus-visible:after:outline-dc-focus-ring", onClick: () => {
                            setIsOpened(!isOpen);
                            onToggle?.(!isOpen);
                        }, children: [icon && _jsx("span", { className: "flex size-9 items-center justify-center rounded-[4px] bg-dc-background-mod-subtle text-dc-interactive-text", children: _jsx(Icon, { name: icon }) }), _jsxs("span", { className: cn('flex flex-col', isCard ? 'min-w-0 flex-1 gap-1' : 'gap-0.5'), children: [_jsx("span", { className: isCard ? 'text-[16px]/[20px] font-semibold text-dc-text-strong' : 'text-[14px]/[18px] font-medium text-dc-text', children: title }), description != null && description !== '' && _jsx("span", { className: isCard ? 'text-[14px]/[18px] font-medium text-dc-text' : 'text-[12px]/[16px] font-medium text-dc-text-subtle', children: description })] }), !isCard && _jsx(Icon, { name: "chevron-small-right", size: 20, className: cn('ml-auto shrink-0 text-dc-interactive-text transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]', isOpen && 'rotate-90') })] }), trailing && _jsx("span", { className: "relative z-1 flex shrink-0 items-center", children: trailing })] }), _jsx("div", { id: id, role: "region", "aria-labelledby": `${id}-title`, inert: !isOpen, className: cn('grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)]', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'), children: _jsx("div", { className: "min-h-0 overflow-hidden", children: _jsx("div", { className: cn('text-[14px]/[18px] text-dc-text', isCard ? 'px-4 pb-4' : 'flex flex-col gap-3 rounded-b-[8px] bg-dc-background-mod-muted p-3'), children: children }) }) })] }));
}
