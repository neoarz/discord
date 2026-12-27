'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { EmojiButton } from '../emoji-button/index.js';
const LINK_CLASS = 'dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline';
/** Takes the place of the text while you edit a message. Pass it to `editor` of a Message. */
export function MessageEditor({ autoFocus = true, defaultValue = '', error, hasNonTextContent, onCancel, onSubmit, onDelete, onEmojiClick, className, ...props }) {
    const submit = ({ value }) => (value.length === 0 && !hasNonTextContent ? onDelete?.() : onSubmit?.(value));
    function handleKeyDown(event) {
        if (event.key === 'Escape' && !event.shiftKey) {
            event.preventDefault();
            event.stopPropagation();
            onCancel?.();
        }
        if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing)
            return;
        event.preventDefault();
        submit(event.currentTarget);
    }
    return (_jsxs("div", { className: className, ...props, children: [_jsx("div", { className: cn('mt-2 -mr-0.5 rounded-[8px] border border-dc-border-muted bg-dc-chat-background text-[16px]/[22px] font-(--dc-weight-body) text-dc-text transition-shadow duration-200 ease-[ease] focus-within:border-dc-border-subtle', error && 'not-hover:not-focus-within:shadow-[0_0_0_2px_var(--dc-text-feedback-critical)]'), children: _jsxs("div", { className: "flex max-h-[50vh] items-start overflow-y-auto pl-[15px] [scrollbar-width:none]", children: [_jsx("textarea", { autoFocus: autoFocus, "aria-label": "Edit Message", dir: "auto", rows: 1, defaultValue: defaultValue, className: "field-sizing-content min-w-0 flex-1 resize-none overflow-hidden bg-transparent py-[17px] pr-2.5 outline-none", onKeyDown: handleKeyDown }), _jsx("span", { className: "sticky top-0 flex h-14 shrink-0 items-center pr-3", children: _jsx(EmojiButton, { onClick: onEmojiClick }) })] }) }), _jsxs("div", { className: "py-[7px] text-[12px]/[12px] font-(--dc-weight-body) text-dc-text", children: ["escape to ", _jsx("button", { type: "button", className: LINK_CLASS, onClick: onCancel, children: "cancel" }), ' • enter to ', _jsx("button", { type: "button", className: LINK_CLASS, onClick: (event) => {
                            const box = event.currentTarget.parentElement?.parentElement?.querySelector('textarea');
                            if (box)
                                submit(box);
                        }, children: "save" })] })] }));
}
