'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { AppTag } from '../app-tag/index.js';
import { useAnimatedImage } from '../avatar/index.js';
import { ButtonAppDots } from '../button/index.js';
import { DisplayName } from '../display-name/index.js';
import { Icon } from '../icon/index.js';
import { Markdown } from '../markdown/index.js';
import { RoleCircleOutlined } from '../role-circle/index.js';
import { Tooltip } from '../tooltip/index.js';
import { compactTimeWidth, MessageContextLine, messageDirection, pressable, ProfileTrigger } from './message-context.js';
export { MESSAGE_ATTACHMENTS, messageDirection } from './message-context.js';
export { MessageLinkedRoleBadge, MessageNewMemberBadge } from './message-badges.js';
export { MessageForward } from './message-forward.js';
export { MessagePublishHint } from './message-publish.js';
export { MessageGroup } from './message-group.js';
const HIGHLIGHT_CLASS = {
    ephemeral: 'bg-dc-background-brand/5 before:bg-dc-background-brand dc-hover:bg-dc-background-brand/10',
    mention: 'bg-dc-message-mentioned-background dc-hover:bg-dc-message-mentioned-background-hover before:bg-dc-icon-feedback-warning',
    reply: 'bg-dc-message-highlight-background dc-hover:bg-dc-background-brand/10 before:bg-dc-background-brand',
    jump: 'bg-[linear-gradient(var(--dc-message-highlight-background),var(--dc-message-highlight-background)),linear-gradient(var(--dc-message-highlight-background),var(--dc-message-highlight-background))] before:bg-dc-text-brand',
    automod: 'bg-dc-message-automod-background dc-hover:bg-dc-message-automod-background-hover before:bg-dc-text-feedback-critical',
    nitro: 'bg-[linear-gradient(to_right,#8547c614,#ab5d8a14)] dc-hover:bg-[linear-gradient(to_right,#8547c633,#ab5d8a33)] before:bg-[linear-gradient(to_top,#8547c6,#b845c1,#ab5d8a)]',
};
const INTERACTIONS = {
    sending: 'Sending command...',
    thinking: '{name} is thinking...',
    'timed-out': 'The application did not respond',
    failed: 'This interaction failed',
};
const STATE_CLASS = { sending: 'opacity-50', failed: 'text-dc-text-feedback-critical [&_a]:text-dc-text-feedback-critical [&_code]:text-dc-text-feedback-critical', unsupported: 'text-dc-text-muted select-none dc-light:text-inherit' };
export function Message({ user, profile, userTag, roleIcon, roleDot, timedOut, time, fullTime, compact, compactAvatar, continued, content: givenContent, mediaTime, editor, context, highlight, ephemeralReason, dismissible = true, onDismiss, state, interaction, edited, muted, rolesNotAdded, actions, onPartClick, hovered, onMouseEnter, onMouseLeave, className, children, ...props }) {
    const [over, setOver] = useState(false);
    const content = state === 'unsupported' ? 'Message cannot be displayed by this version of the app.' : givenContent;
    const openAuthor = () => onPartClick?.('author');
    const mark = edited && _jsx(EditedMark, { date: edited, compact: compact });
    const hasText = content !== undefined && !editor && !interaction;
    const text = (_jsx(Markdown, { type: user?.app ? 'app-message' : 'message', className: cn('-ml-[72px] overflow-hidden pl-[72px] font-(--dc-weight-body)', compact && 'ml-0 inline overflow-visible pl-0', messageDirection(content ?? ''), state && STATE_CLASS[state]), jumboEmoji: !mediaTime && !compact, prefix: mediaTime && _jsxs("button", { type: "button", className: "dc-focus-ring mr-1 cursor-pointer rounded-[4px] text-dc-text-link", onClick: () => onPartClick?.('media-time'), children: ["@", mediaTime] }), suffix: mark, children: content ?? '' }));
    const isActionable = !editor && state !== 'sending' && interaction !== 'sending' && (highlight !== 'ephemeral' || state === 'failed');
    return (_jsxs("article", { tabIndex: actions && isActionable ? 0 : undefined, "data-discord-hovered": hovered || Boolean(editor) || undefined, "data-discord-compact": compact || undefined, onMouseEnter: (event) => {
            setOver(true);
            onMouseEnter?.(event);
        }, onMouseLeave: (event) => {
            setOver(false);
            onMouseLeave?.(event);
        }, "data-discord-group": user && '', "data-discord-mentioned": highlight === 'mention' ? '' : undefined, className: cn('group/message relative rounded-r-[4px] py-0.5 pr-6 pl-[72px] wrap-break-word outline-none dc-hover:bg-dc-message-background-hover', interaction === 'sending' && 'opacity-50', user && 'mt-[17px] min-h-11', compact && ['mt-0 min-h-[26px] pl-20', user && !continued && 'mt-px'], highlight && ['before:absolute before:inset-y-0 before:left-0 before:w-0.5', HIGHLIGHT_CLASS[highlight]], !compact && [
            'has-data-[discord-thread]:after:absolute has-data-[discord-thread]:after:bottom-[29px] has-data-[discord-thread]:after:left-[35px] has-data-[discord-thread]:after:box-content has-data-[discord-thread]:after:w-8',
            'has-data-[discord-thread]:after:rounded-bl-[8px] has-data-[discord-thread]:after:border-b-2 has-data-[discord-thread]:after:border-l-2 has-data-[discord-thread]:after:border-dc-spine',
            context ? 'after:top-[70px]' : 'after:top-12',
        ], className), ...props, children: [context && _jsx(MessageContextLine, { context: context, compactTime: compact ? (time ?? '') : undefined, onPress: (part) => onPartClick?.(part) }), compact && user && (_jsxs("div", { className: "relative -ml-20 pl-20 -indent-16 before:hidden group-has-data-[discord-thread]/message:before:block before:absolute before:start-10 before:top-6 before:bottom-0 before:w-0.5 before:bg-dc-background-mod-subtle text-[16px]/[22px] font-(--dc-weight-body) [&_:is(pre,ul,ol,blockquote,h1,h2,h3)]:indent-0", children: [_jsx(CompactHeader, { user: user, profile: profile, tag: userTag, roleIcon: roleIcon, roleDot: roleDot, timedOut: timedOut, hovered: hovered || over, time: time, fullTime: fullTime, muted: muted, onPress: openAuthor, showAvatar: compactAvatar, continued: continued }), hasText && text] })), user && !compact && _jsx(MessageHeader, { user: user, profile: profile, tag: userTag, roleIcon: roleIcon, roleDot: roleDot, timedOut: timedOut, hovered: hovered || over, time: time, fullTime: fullTime, muted: muted, onPress: openAuthor }), !user && time && (_jsx(WithDate, { date: fullTime, children: _jsx("time", { className: "absolute left-0 z-1 w-14 text-right text-[11px]/[22px] font-medium text-dc-text-muted opacity-0 select-none group-focus-visible/message:opacity-100 group-dc-hover/message:opacity-100", children: time }) })), editor, interaction && _jsx(InteractionLine, { interaction: interaction, name: user?.name ?? 'App' }), hasText && !(compact && user) && text, (children || rolesNotAdded || highlight === 'ephemeral') && (_jsxs("div", { "data-discord-app-components": true, className: cn(compact && 'relative before:hidden has-data-[discord-thread]:before:block before:absolute before:top-0 before:bottom-[29px] before:-start-10 before:box-content before:w-9 before:rounded-es-[8px] before:border-s-2 before:border-b-2 before:border-dc-border-subtle', 'grid grid-cols-[minmax(0,1fr)] justify-items-start gap-1 py-0.5 has-[>.dc-app-component]:w-fit has-[>.dc-app-component]:max-w-[min(600px,100%)] has-[>.dc-app-component]:justify-items-stretch has-[>.dc-app-component]:gap-2 [&:not(:has(>.dc-app-component))>[data-discord-app-controls]+[data-discord-app-controls]]:mt-0.5 [&>[data-discord-reactions]]:order-1 [&>[data-discord-thread]]:order-4'), children: [rolesNotAdded && _jsx("div", { className: "text-[12px]/[16px] text-dc-text-feedback-critical", children: "Some roles were not mentioned or added to the thread." }), children, content === undefined && mark, highlight === 'ephemeral' && _jsx(EphemeralNotice, { reason: ephemeralReason, dismissible: dismissible, onDismiss: onDismiss })] })), actions && isActionable && (_jsx("div", { className: cn('pointer-events-none absolute right-0 z-1 pr-3.5 pl-8 opacity-0 group-dc-hover/message:pointer-events-auto group-dc-hover/message:opacity-100', user && !compact && context?.type !== 'reply' ? '-top-4' : '-top-[25px]'), children: actions })), actions && isActionable && _jsx("span", { className: "pointer-events-none absolute inset-x-1 inset-y-0 hidden rounded-[4px] outline-4 outline-dc-focus-ring group-focus-visible/message:block" })] }));
}
function InteractionLine({ interaction, name }) {
    const hasFailed = interaction === 'timed-out' || interaction === 'failed';
    return (_jsxs("div", { className: cn('mt-1 flex items-center gap-2 text-[16px]/[20px]', hasFailed && 'text-dc-text-feedback-critical'), children: [hasFailed ? _jsx(Icon, { name: "circle-error", size: 16, className: "shrink-0 text-dc-icon-feedback-critical" }) : _jsx(ButtonAppDots, {}), INTERACTIONS[interaction].replace('{name}', name)] }));
}
function MessageHeader({ user, profile, tag, roleIcon, roleDot, timedOut, hovered, time, fullTime, muted, onPress }) {
    const decoration = useAnimatedImage(user.decoration, hovered ? user.movingDecoration : undefined);
    return (_jsxs(_Fragment, { children: [_jsx(ProfileTrigger, { profile: profile, children: _jsx("img", { "aria-hidden": true, "data-discord-avatar": true, className: cn('absolute left-4 z-1 mt-0.5 size-10 cursor-pointer overflow-hidden rounded-full object-cover before:block before:size-full before:bg-dc-background-mod-subtle hover:drop-shadow-dc-medium active:translate-y-px', timedOut && 'opacity-50'), src: user.avatar, alt: " ", onClick: onPress }) }), decoration && _jsx("img", { "aria-hidden": true, className: "pointer-events-none absolute left-[12.8px] z-1 -mt-px size-12 max-w-none select-none group-has-[[data-discord-avatar]:active]/message:translate-y-px", src: decoration, alt: "" }), _jsxs("h3", { className: "min-h-[22px] overflow-clip [overflow-clip-margin:4px] text-[16px]/[22px] whitespace-break-spaces", children: [_jsxs("span", { className: "mr-1", children: [timedOut && _jsx(TimedOutIcon, { className: "mr-2" }), _jsx(AuthorName, { user: user, profile: profile, roleDot: roleDot, hovered: hovered, onPress: onPress }), roleIcon && _jsx("img", { className: "relative top-px ml-1 inline size-5 align-top", src: roleIcon, alt: "" }), tag && _jsx("span", { className: "ml-1", children: tag }), user.app && _jsx(AppTag, { verified: user.app === 'verified' })] }), time && _jsx(WithDate, { date: fullTime, children: _jsx("time", { className: "ml-1 inline-block h-5 text-[12px]/[22px] font-medium text-dc-chat-text-muted", children: time }) }), muted && _jsx(SilentIcon, { className: "mx-1" })] })] }));
}
function AuthorName({ user, profile, roleDot, hovered, onPress }) {
    return (_jsxs(_Fragment, { children: [roleDot && _jsx(RoleCircleOutlined, { color: user.color, className: "mr-1" }), _jsx(ProfileTrigger, { profile: profile, children: _jsx("span", { ...pressable(onPress), className: "dc-focus-ring cursor-pointer rounded-[4px] font-(--dc-weight-link) text-dc-text-strong hover:underline", children: _jsx(DisplayName, { roleColor: roleDot ? undefined : user.color, ...user.nameStyle, glowing: hovered, animated: hovered, children: user.name }) }) })] }));
}
function TimedOutIcon({ className }) {
    return (_jsx(Tooltip, { label: "This is only visible to moderators and indicates this user is timed out.", children: _jsx(Icon, { name: "clock-warning", size: 12, className: cn('inline align-[-1px] text-dc-icon-feedback-critical', className) }) }));
}
function SilentIcon({ className }) {
    return (_jsx(Tooltip, { label: "This is a @silent message.", children: _jsx(Icon, { name: "bell-z", size: 16, className: cn('relative top-[3px] inline cursor-pointer align-top text-dc-interactive-text', className) }) }));
}
function CompactHeader({ user, profile, tag, roleIcon, roleDot, timedOut, hovered, time = '', fullTime, muted, onPress, showAvatar, continued }) {
    return (_jsxs("h3", { className: "inline", children: [_jsx(WithDate, { date: fullTime, children: _jsx("time", { className: cn('mr-1 inline-block h-5 cursor-default text-right indent-0 text-[11px]/[22px] font-medium text-dc-text-muted', continued && 'opacity-0 group-focus-visible/message:opacity-100 group-dc-hover/message:opacity-100'), style: { width: compactTimeWidth(time) }, children: time }) }), showAvatar && _jsx(ProfileTrigger, { profile: profile, children: _jsx("img", { "aria-hidden": true, className: cn('relative top-[.18em] mr-[.25em] ml-[.1em] inline size-[1em] cursor-pointer rounded-full object-cover align-baseline', timedOut && 'opacity-50'), src: user.avatar, alt: " ", onClick: onPress }) }), _jsxs("span", { className: "mr-1", children: [timedOut && _jsx(TimedOutIcon, { className: "mx-1" }), user.app && _jsxs(_Fragment, { children: [' ', _jsx(AppTag, { verified: user.app === 'verified', className: "mr-1 ml-0 indent-0" }), ' '] }), _jsx(AuthorName, { user: user, profile: profile, roleDot: roleDot, hovered: hovered, onPress: onPress }), roleIcon && _jsx("img", { className: "relative top-px ml-1 inline size-5 align-top", src: roleIcon, alt: "" }), tag && _jsx("span", { className: "ml-1 indent-0", children: tag })] }), ' ', muted && _jsx(SilentIcon, { className: "mx-1" })] }));
}
const DATE_DELAY_MS = 750;
function WithDate({ date, children }) {
    return date ? _jsx(Tooltip, { label: date, delay: DATE_DELAY_MS, children: children }) : children;
}
function EditedMark({ date, compact }) {
    return (_jsx("span", { className: cn('ml-1 inline-block h-5 indent-0 text-[12px]/[22px] font-medium select-none', compact ? 'text-dc-text-muted' : 'text-dc-chat-text-muted'), children: _jsx(WithDate, { date: date === true ? undefined : date, children: _jsx("span", { className: "text-[10px]/[1] font-normal", children: "(edited)" }) }) }));
}
function EphemeralNotice({ reason, dismissible, onDismiss }) {
    const dismiss = (label) => _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: onDismiss, children: label });
    return (_jsxs("div", { className: "order-3 mt-1 min-h-4 text-[12px]/[12px] font-(--dc-weight-body) text-dc-text-muted", children: [_jsx(Icon, { name: "eye", size: 16, className: "mr-1 inline align-text-bottom" }), reason ? (_jsxs("span", { className: "inline-flex flex-col leading-[1.33]", children: [_jsx("span", { children: "Only you can see this message." }), _jsxs("span", { children: [reason, dismissible && _jsxs(_Fragment, { children: [" \u2022 ", dismiss('Dismiss')] })] })] })) : (_jsxs(_Fragment, { children: ["Only you can see this", dismissible && _jsxs(_Fragment, { children: [" \u2022 ", dismiss('Dismiss message')] })] }))] }));
}
