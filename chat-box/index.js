'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { EmojiButton } from '../emoji-button/index.js';
import { Icon } from '../icon/index.js';
import { ChatBoxLimit } from './chat-box-limit.js';
export { ChatBoxBar, ChatBoxCloseButton, ChatBoxReplyBar, ChatBoxWelcomeBar, } from './chat-box-bars.js';
export { ChatBoxLimit } from './chat-box-limit.js';
export { ChatBoxNotice, ChatBoxPlaceholder, ChatBoxRequestNotice, ChatBoxTimeoutCard, ChatBoxTimeoutNotice, } from './chat-box-notice.js';
export { ChatBoxStickers } from './chat-box-stickers.js';
const PICKERS = [
    { name: 'gift', label: 'Send a gift' },
    { name: 'gif', label: 'Open GIF picker' },
    { name: 'sticker', label: 'Open sticker picker' },
    { name: 'reaction' },
    { name: 'apps', label: 'Apps' },
];
const BUTTON_CLASS = 'flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] transition-colors duration-200 hover:bg-dc-interactive-background-selected hover:text-dc-interactive-text-active aria-expanded:text-dc-interactive-text-active dc-focus-ring';
/** Each line starts at the right if its first letter is Arabic or Hebrew. */
const EDITOR_CLASS = 'min-w-0 flex-1 py-[17px] pr-2.5 font-(--dc-weight-body) [unicode-bidi:plaintext]';
/** Nitro has a wheel in every message longer than this. */
const LENGTH_WITHOUT_NITRO = 2000;
const LENGTH_WITH_NITRO = 4000;
export function ChatBox({ disabled, placeholder = disabled ? 'You do not have permission to send messages in this channel.' : 'Message #general', defaultValue = '', children, command, bars, floatingBars, attachments, voiceRecorder, openPicker, compact, showSendButton, nitro, maxLength = nitro ? LENGTH_WITH_NITRO : LENGTH_WITHOUT_NITRO, showNitroOffer, invalid, highlighted, className, onAttach, onNitroClick, onPick, onSubmit, onChange, onKeyDown, ...props }) {
    const [text, setText] = useState(defaultValue);
    const remaining = maxLength - (disabled ? 0 : text.length);
    const isNearLimit = remaining <= maxLength / 10;
    const hasWheel = !disabled && nitro && text.length > LENGTH_WITHOUT_NITRO && remaining >= 0;
    const canSend = Boolean(text.trim() || children || attachments);
    const pickers = PICKERS.filter(({ name }) => command ? command.showEmoji && name === 'reaction' : !compact || (name !== 'gif' && name !== 'sticker'));
    function submitOnEnter(event) {
        onKeyDown?.(event);
        if (event.defaultPrevented || event.key !== 'Enter' || event.nativeEvent.isComposing || event.currentTarget.readOnly)
            return;
        if (event.altKey) {
            event.preventDefault();
            // The only way to change a field that the browser can undo.
            document.execCommand('insertText', false, '\n');
            return;
        }
        if (!onSubmit || event.shiftKey)
            return;
        const { value, selectionStart } = event.currentTarget;
        if (isInCodeBlock(value.slice(0, selectionStart)))
            return;
        event.preventDefault();
        if (canSend)
            onSubmit();
    }
    return (_jsxs("div", { className: cn('relative mx-2 mb-2 rounded-[8px] border border-dc-border-muted bg-dc-chat-background text-[16px]/[22px] font-normal text-dc-text transition-shadow duration-200 ease-[ease] focus-within:border-dc-border-subtle', invalid && 'not-hover:not-focus-within:shadow-[0_0_0_2px_var(--dc-text-feedback-critical)]', highlighted && 'not-focus-within:shadow-[0_0_0_4px_var(--dc-blue-345)]', className), children: [floatingBars, bars && _jsx("div", { className: cn('border-b border-dc-border-subtle bg-dc-background-surface-higher *:not-last:border-b *:not-last:border-dc-border-subtle', !floatingBars && 'rounded-t-[8px]'), children: bars }), _jsxs("div", { className: "max-h-[50vh] overflow-x-hidden overflow-y-auto rounded-[8px] [scrollbar-width:none]", children: [attachments, voiceRecorder ? (_jsx("div", { className: "pl-3", children: voiceRecorder })) : (_jsxs("div", { className: cn('flex items-start', disabled && 'cursor-not-allowed', (isNearLimit || hasWheel) && (showNitroOffer ? 'min-h-28' : 'min-h-22')), children: [!disabled && (command ? (_jsx("span", { className: "sticky top-0 shrink-0 py-[15px] pr-3 pl-4 *:block *:size-6 [&>img]:rounded-full", children: command.icon })) : (_jsx("span", { className: "sticky top-0 flex h-14 w-[63px] shrink-0 items-center pl-[11px] text-dc-interactive-text", children: _jsx("button", { type: "button", "aria-label": "More message options", "aria-haspopup": "menu", className: BUTTON_CLASS, onClick: onAttach, children: _jsx(Icon, { name: "plus-large", size: 20 }) }) }))), !disabled && children ? (_jsx("div", { className: cn(EDITOR_CLASS, 'whitespace-break-spaces wrap-break-word'), children: children })) : (_jsx("textarea", { "aria-label": placeholder, rows: 1, placeholder: placeholder, value: disabled ? '' : text, disabled: disabled, className: cn(EDITOR_CLASS, 'field-sizing-content resize-none overflow-hidden bg-transparent outline-none placeholder:truncate placeholder:text-dc-channel-text-area-placeholder placeholder:opacity-100 disabled:pointer-events-none', disabled && 'pl-[15px]'), onChange: (event) => {
                                    setText(event.currentTarget.value);
                                    onChange?.(event);
                                }, onKeyDown: submitOnEnter, ...props })), !disabled && (pickers.length > 0 || showSendButton) && (_jsxs("span", { className: "sticky top-0 flex h-14 shrink-0 items-center gap-2 pr-3 text-dc-interactive-text", children: [pickers.map((picker) => (picker.name === 'reaction' ? (_jsx(EmojiButton, { open: openPicker === picker.name, onClick: () => onPick?.(picker.name) }, picker.name)) : (_jsx("button", { type: "button", "aria-label": picker.label, "aria-haspopup": "dialog", "aria-expanded": openPicker === picker.name, className: BUTTON_CLASS, onClick: () => onPick?.(picker.name), children: _jsx(Icon, { name: picker.name, size: 20 }) }, picker.name)))), showSendButton && (_jsxs(_Fragment, { children: [_jsx("span", { className: "h-[22px] w-px bg-dc-border-normal" }), _jsx(ChatBoxSendButton, { disabled: !canSend, onClick: onSubmit })] }))] }))] }))] }), !disabled && !voiceRecorder && (isNearLimit || hasWheel) && _jsx(ChatBoxLimit, { remaining: remaining, showCount: isNearLimit, showNitroOffer: isNearLimit && showNitroOffer, nitroLimit: hasWheel ? maxLength : undefined, className: "absolute right-3.5 bottom-2.5", onNitroClick: onNitroClick })] }));
}
/** True after three backticks that are still open, where Enter starts a new line. */
function isInCodeBlock(textBefore) {
    return textBefore.split('```').length % 2 === 0;
}
const SEND_COLOR_CLASS = '[--dc-send-active:var(--dc-brand-500)] [--dc-send-hover:var(--dc-brand-430)] dc-light:[--dc-send-active:var(--dc-text-brand)] dc-light:[--dc-send-hover:var(--dc-text-brand)] dc-light:[--dc-send-icon-hover:var(--dc-interactive-text-active)]';
export function ChatBoxSendButton({ label = 'Send Message', className, ...props }) {
    return (_jsx("button", { type: "button", "aria-label": label, className: cn(SEND_COLOR_CLASS, 'group/send dc-focus-ring flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-dc-text-brand transition-colors duration-200 enabled:hover:bg-dc-interactive-background-selected enabled:hover:text-(--dc-send-hover) enabled:focus:text-(--dc-send-hover) enabled:active:text-(--dc-send-active) disabled:cursor-not-allowed disabled:text-dc-icon-muted disabled:opacity-50', className), ...props, children: _jsx("span", { className: "p-0.5 group-enabled/send:hover:text-[var(--dc-send-icon-hover,currentcolor)]", children: _jsx(Icon, { name: "send-message", size: 20 }) }) }));
}
