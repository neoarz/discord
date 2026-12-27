'use client';
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { ChatBoxCloseButton } from '../chat-box/index.js';
/** Pass it to a ChatBox as its children. */
export function CommandForm({ name, options = [], remainingCount = 0, className }) {
    return (_jsxs("div", { className: cn('-mt-2 -mb-1 -ml-1 flex flex-wrap', className), children: [_jsxs("span", { className: "mr-1 ml-1 pt-2 font-semibold", children: ["/", name] }), options.map((option, index) => (_jsxs("span", { className: cn('mt-1.5 flex max-w-[calc(100%-30px)] self-start rounded-[4px] border border-dc-background-base-lowest bg-dc-background-mod-normal dc-light:border-dc-interactive-background-selected dc-light:bg-dc-background-base-lower', index === options.length - 1 ? 'mr-1.5' : 'mr-2', option.selected && 'border-[Highlight]! dc-light:border-[Highlight]!', option.invalid && !option.selected && 'border-dc-red-400! dc-light:border-dc-red-400!'), children: [_jsx("span", { className: "shrink-0 rounded-l-[4px] bg-dc-background-surface-high px-2 py-px select-none dc-light:bg-dc-background-base-lowest", children: option.name }), _jsx("span", { className: "min-w-4 flex-1 px-2 py-px whitespace-pre-wrap", children: option.value })] }, option.name))), remainingCount > 0 && _jsx("span", { className: "flex-1 pt-2 pl-1 whitespace-nowrap text-dc-text-muted select-none", children: trailingText(remainingCount, options.length > 0) })] }));
}
function trailingText(count, hasOptions) {
    if (hasOptions)
        return `+${count} more`;
    return `+${count} ${count === 1 ? 'option' : 'options'}`;
}
/** Explains the command or the option. Pass it to `bars` of the ChatBox. */
export function CommandFormBar({ title, description, error, onClose }) {
    return (_jsxs("div", { className: "flex items-center py-0.5 pl-4", children: [_jsxs("div", { className: "flex min-w-0 flex-1 items-baseline gap-2 text-[14px]/[16px] font-medium", children: [_jsx("span", { className: "shrink-0 text-[16px]/[20px] font-semibold text-dc-interactive-text-active", children: title }), _jsx("span", { className: cn('truncate', error ? 'text-dc-red-400' : 'text-dc-interactive-text'), children: error ?? description })] }), _jsx(ChatBoxCloseButton, { label: "Close", onClick: onClose })] }));
}
