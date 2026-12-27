'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { SystemMessageIcon } from './system-message-icon.js';
export { SystemMessageWelcomeCard } from './system-message-welcome.js';
export { SystemMessageAlertCard, SystemMessageAutomodLine, SystemMessageEnabledBy } from './system-message-automod.js';
export { SystemMessageGiftCard } from './system-message-gift.js';
export { SystemMessageLink } from './system-message-link.js';
export { SystemMessageNitroCard, SystemMessageTrialCard } from './system-message-nitro.js';
export { SystemMessagePollCard } from './system-message-poll.js';
export { SystemMessageThanksCard } from './system-message-thanks.js';
export { SystemMessageVoiceInviteCard } from './system-message-voice-invite.js';
const STAGE_TYPES = new Set(['stage', 'stage-start', 'hand', 'speaker']);
export function SystemMessage({ type = 'join', compact, time, thread, card, className, children, ...props }) {
    return (_jsxs("div", { "data-discord-system-message": "", "data-discord-group": "", className: cn('relative mt-[17px] min-h-[22px] rounded-r-[4px] py-1 pr-6 pl-[72px] font-(--dc-weight-body) text-dc-channels hover:bg-dc-message-background-hover', !thread && '[[data-discord-system-message]+&]:mt-0', compact && 'mt-px pl-20', STAGE_TYPES.has(type) && 'text-dc-text-strong', thread && 'after:absolute after:top-7 after:bottom-[29px] after:left-[35px] after:box-content after:w-8 after:rounded-bl-[8px] after:border-b-2 after:border-l-2 after:border-dc-spine *:data-discord-thread:mt-1', compact && thread && 'after:bottom-8 after:left-12 after:w-7 after:border-dc-border-subtle', className), ...props, children: [_jsxs("div", { className: "flex", children: [_jsx("span", { className: cn('flex h-[1lh] shrink-0 items-center justify-center', compact ? '-ms-[4ch] me-4' : 'absolute left-0 w-[72px]'), children: _jsx(SystemMessageIcon, { type: type }) }), _jsxs("div", { className: "min-w-0", children: [children, time && _jsx("time", { className: cn('ml-1 font-medium', compact ? 'text-[11px]/[22px] text-dc-text-muted' : 'text-[12px]/[22px] text-dc-chat-text-muted', type === 'boost' ? 'block' : 'inline-block h-5'), children: time })] })] }), thread, card] }));
}
export function SystemMessageAction({ className, children, ...props }) {
    return (_jsxs("span", { className: "ml-[3px]", children: ["\u2014", _jsx("button", { type: "button", className: cn('dc-focus-ring ml-[3px] cursor-pointer rounded-[4px] font-(--dc-weight-link) text-dc-text-link hover:underline', className), ...props, children: children })] }));
}
/** The button with a waving sticker under a line about a new member. Use it as `card`. */
export function SystemMessageWave({ sticker, onClick, children = 'Wave to say hi!' }) {
    return (_jsx("div", { className: "mt-0.5", children: _jsx(Button, { variant: "secondary", onClick: onClick, children: _jsxs("span", { className: "flex items-center gap-1", children: [_jsx("img", { className: "size-6 object-contain", src: sticker, alt: "" }), children] }) }) }));
}
