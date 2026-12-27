'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { AppTag } from '../app-tag/index.js';
import { DisplayName } from '../display-name/index.js';
import { Icon } from '../icon/index.js';
import { Markdown } from '../markdown/index.js';
import { Popout } from '../popout/index.js';
// Discord checks the first strong character of the source, before parsing Markdown.
const LTR_CHARS = 'A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\u02b8\u0300-\u0590\u0800-\u1fff\u200e\u2c00-\ufb1c\ufe00-\ufe6f\ufefd-\uffff';
const RTL_CHARS = '\u0591-\u07ff\ufb1d-\ufdfd\ufe70-\ufefc';
const RTL = new RegExp(`^[^${LTR_CHARS}]*[${RTL_CHARS}]`);
export function messageDirection(text) {
    return RTL.test(text) && 'text-left [unicode-bidi:plaintext]';
}
export const MESSAGE_ATTACHMENTS = {
    image: { icon: 'image', width: 20, placeholder: 'Click to see attachment' },
    sticker: { icon: 'sticker-small', width: 20, placeholder: 'Click to see sticker' },
    command: { icon: 'slash-box', width: 20, placeholder: 'Click to see command' },
    message: { icon: undefined, width: 0, placeholder: 'Click to see message' },
    'voice-message': { icon: 'microphone', width: 15.8, placeholder: 'Click to see voice message' },
};
const SYSTEM_ICONS = {
    join: _jsx("svg", { className: "mr-1 size-3 shrink-0", viewBox: "0 0 18 18", "aria-hidden": true, children: _jsx("path", { fill: "#3ba55c", d: "M0 8h14.2l-3.6-3.6L12 3l6 6-6 6-1.4-1.4 3.6-3.6H0" }) }),
    subscription: _jsx(Icon, { name: "ticket", size: 12, className: "mr-1 shrink-0" }),
    poll: _jsx(Icon, { name: "polls", size: 20, className: "mr-1 shrink-0 text-dc-icon-subtle" }),
};
const PLACEHOLDERS = {
    blocked: 'Blocked message',
    ignored: 'Ignored message',
    deleted: 'Original message was deleted',
    unavailable: 'Message could not be loaded',
};
export function pressable(onPress) {
    return {
        role: 'button',
        tabIndex: 0,
        onClick: onPress,
        onKeyDown(event) {
            if (event.key !== 'Enter' && event.key !== ' ')
                return;
            event.preventDefault();
            event.currentTarget.click();
        },
    };
}
export function ProfileTrigger({ profile, children }) {
    return profile ? _jsx(Popout, { content: profile, children: children }) : children;
}
const SPINE_CLASS = 'absolute top-2 right-(--dc-spine-end,100%) -bottom-0.5 left-(--dc-spine-start,-37px) mr-1 rounded-tl-[6px] border-t-2 border-l-2 border-dc-spine';
/** Discord leaves the same room for every time of a kind, so that the names line up. */
export function compactTimeWidth(time) {
    if (/[AP]M$/.test(time))
        return 49.6;
    return time.length <= 5 ? 36 : 68;
}
const COMPACT_GAP = 4;
const COMPACT_INDENT = 64;
const COMPACT_PADDING = 10;
/** Of a compact message, `compactTime` is the time. The line starts after the room for it. */
export function MessageContextLine({ context, compactTime, onPress }) {
    const isCompact = compactTime !== undefined;
    const timeWidth = compactTimeWidth(compactTime ?? '');
    const compactStyle = {
        marginLeft: timeWidth + COMPACT_GAP - COMPACT_INDENT,
        paddingLeft: COMPACT_PADDING,
        marginBottom: 0,
        '--dc-spine-start': `${-timeWidth / 2 - COMPACT_GAP - 1}px`,
        '--dc-spine-end': `calc(100% - ${COMPACT_PADDING}px)`,
    };
    return (_jsx("div", { style: isCompact ? compactStyle : undefined, className: cn('group/context relative mb-1 flex items-center text-[14px]/[18px] whitespace-pre select-none', context.type === 'command' && 'h-[18px]'), children: context.type === 'reply' ? _jsxs(_Fragment, { children: [_jsx(JumpSpine, { onClick: () => onPress('reply') }), _jsx(Reply, { ...context, isCompact: isCompact, onPress: onPress })] }) : _jsx(Command, { ...context, isCompact: isCompact, onPress: onPress }) }));
}
function JumpSpine({ onClick }) {
    return (_jsx("button", { type: "button", "aria-label": "Jump To Reply", "data-discord-jump": "", onClick: onClick, className: cn(SPINE_CLASS, 'cursor-pointer transition-[border] duration-50 before:absolute before:-inset-x-[5px] before:-top-2.5 before:-bottom-[5px] group-has-[[data-discord-jump]:hover]/context:border-dc-interactive-text dc-focus-ring') }));
}
function Reply({ user, profile, userTag, text = '', attachment, media: moment, system, forwarded, mention, state, isCompact, commandTarget, onPress }) {
    const isEmpty = !text && !moment;
    const media = attachment || (isEmpty && !state) ? MESSAGE_ATTACHMENTS[typeof attachment === 'string' ? attachment : 'image'] : undefined;
    const placeholder = moment ? undefined : state ? PLACEHOLDERS[state] : isEmpty && media?.placeholder;
    const preview = moment ? _jsx(MediaMoment, { ...moment }) : placeholder ? _jsx("span", { className: "pr-0.5 italic", children: placeholder }) : _jsx("div", { className: "min-w-0", inert: true, children: _jsx(Markdown, { type: "reply", className: cn(REPLY_TEXT_CLASS, messageDirection(text)), children: text }) });
    return (_jsxs(_Fragment, { children: [commandTarget && (isCompact || !user || state === 'blocked' || state === 'unavailable' || state === 'deleted') ? (_jsx(Icon, { name: "chat", size: 16, className: "mr-1 shrink-0" })) : system ? SYSTEM_ICONS[system] : user && state !== 'blocked' && !isCompact ? _jsx(ContextAvatar, { user: user, profile: profile, onPress: () => onPress('reply-author') }) : _jsx(ReplyBadge, {}), !system && user?.app && _jsx(AppTag, { verified: user.app === 'verified', className: "top-0 mr-1 ml-0" }), !system && user && _jsx(ContextName, { user: user, profile: profile, mention: mention, onPress: () => onPress('reply-author') }), !system && user && userTag && _jsx(ContextTag, { children: userTag }), forwarded && state !== 'deleted' && _jsx(Icon, { name: "arrow-angle-right-up", size: 20, className: "mr-1 shrink-0 text-dc-interactive-icon" }), state === 'deleted' ? (_jsx("div", { className: "min-w-0 truncate", children: preview })) : (_jsx("div", { ...pressable(() => onPress('reply')), "aria-label": placeholder || moment?.title || text, "data-discord-jump": "", className: "dc-focus-ring flex max-h-[1.25em] min-w-0 cursor-pointer overflow-hidden rounded-[4px] group-has-[[data-discord-jump]:hover]/context:text-dc-text-strong", children: preview })), media?.icon && (!state || state === 'blocked' || state === 'ignored') && _jsx(Icon, { name: media.icon, size: 20, className: "ml-1 shrink-0", style: { width: media.width } })] }));
}
function MediaMoment({ title, time, type }) {
    return (_jsxs("span", { className: "inline-flex min-w-0 items-center gap-1", children: [type === 'clip' && _jsx(Icon, { name: "clips", size: 16, className: "shrink-0" }), _jsx("span", { className: "min-w-0 truncate font-semibold text-dc-text", children: title }), _jsxs("span", { className: "text-dc-text-link", children: ["@", time] })] }));
}
const REPLY_TEXT_CLASS = 'line-clamp-1 w-full break-all font-(--dc-weight-body) [&_.dc-emoji]:size-[1.25em] [&_.dc-emoji]:align-text-top';
function Command({ user, profile, userTag, command, options, target, blocked, isCompact, onPress }) {
    return (_jsxs(_Fragment, { children: [_jsx("span", { className: SPINE_CLASS }), blocked || (isCompact && command !== undefined) ? _jsx(CommandBadge, {}) : _jsx(ContextAvatar, { user: user, profile: profile, onPress: () => onPress('command-user') }), _jsx(ContextName, { user: user, profile: profile, onPress: () => onPress('command-user') }), userTag && _jsx(ContextTag, { children: userTag }), command === undefined && _jsxs(_Fragment, { children: [' started an ', _jsx("span", { ...pressable(() => onPress('activity')), className: "dc-focus-ring cursor-pointer rounded-[4px] font-medium text-dc-text-link opacity-64 hover:underline", children: "activity" })] }), command !== undefined && _jsx("span", { children: ' used ' }), command !== undefined && (target ? (_jsx("span", { className: "shrink-0 font-medium text-dc-text-link opacity-64", children: command })) : (_jsx(CommandChip, { command: command, options: options, onPress: () => onPress('command') }))), target && _jsx(Icon, { name: "chevron-small-right", size: 12, className: "mr-0.5 shrink-0" }), target && ('type' in target ? _jsx(Reply, { ...target, commandTarget: true, isCompact: isCompact, onPress: onPress }) : _jsxs(_Fragment, { children: [!isCompact && _jsx(ContextAvatar, { user: target, onPress: () => onPress('command-target') }), _jsx(ContextName, { user: target, target: true, onPress: () => onPress('command-target') })] }))] }));
}
function CommandChip({ command, options, onPress }) {
    const chip = (_jsxs("span", { ...pressable(onPress), className: "dc-focus-ring flex cursor-pointer items-center rounded-[3px] bg-dc-mention-background px-0.5 font-medium text-dc-text-link hover:bg-dc-background-brand hover:text-white", children: [_jsx(Icon, { name: "apps", size: 10, className: "mr-[3px]" }), command] }));
    if (!options)
        return chip;
    return _jsx(Popout, { side: "top", align: "center", animation: "fade", content: _jsx(CommandOptions, { command: command, options: options }), children: chip });
}
function CommandOptions({ command, options }) {
    return (_jsxs("div", { className: "relative max-w-[350px] font-dc text-[16px]/[20px] text-dc-text", children: [_jsxs("div", { className: "rounded-[5px] bg-dc-background-surface-high px-3 py-2 wrap-break-word shadow-[0_0_0_1px_var(--dc-border-subtle),var(--dc-shadow-high)]", children: ["/", command, options.map(({ name, value }) => _jsxs("span", { children: [" ", name, ": ", _jsx("span", { className: "text-dc-text-strong", children: value })] }, name))] }), _jsx("span", { className: "absolute top-full left-1/2 -ml-[5px] border-[5px] border-transparent border-t-dc-background-surface-high" })] }));
}
function ContextAvatar({ user, profile, onPress }) {
    return _jsx(ProfileTrigger, { profile: profile, children: _jsx("img", { className: "mr-1 size-4 shrink-0 cursor-pointer rounded-full object-cover", src: user.avatar, alt: "", onClick: onPress }) });
}
function ContextTag({ children }) {
    return _jsx("span", { className: "mr-1 -ml-0.5 flex shrink-0 opacity-64 [&_img]:size-3 [&_svg]:size-3", children: children });
}
function ContextName({ user, profile, mention, target, onPress }) {
    return (_jsx(ProfileTrigger, { profile: profile, children: _jsxs("span", { ...pressable(onPress), className: cn('dc-focus-ring mr-1 cursor-pointer rounded-[4px] font-(--dc-weight-link) text-dc-text-strong opacity-64 hover:underline', target ? 'shrink-3 overflow-hidden text-ellipsis' : 'shrink-0'), children: [mention && '@', _jsx(DisplayName, { roleColor: user.color, ...user.nameStyle, children: user.name })] }) }));
}
function ReplyBadge() {
    return (_jsx("span", { className: "mr-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-dc-background-base-lowest text-dc-text", children: _jsx("svg", { width: 10.8, height: 7.2, viewBox: "0 0 12 8", fill: "currentColor", "aria-hidden": true, children: _jsx("path", { d: "M0.809739 3.59646L5.12565 0.468433C5.17446 0.431163 5.23323 0.408043 5.2951 0.401763C5.35698 0.395482 5.41943 0.406298 5.4752 0.432954C5.53096 0.45961 5.57776 0.50101 5.61013 0.552343C5.64251 0.603676 5.65914 0.662833 5.6581 0.722939V2.3707C10.3624 2.3707 11.2539 5.52482 11.3991 7.21174C11.4028 7.27916 11.3848 7.34603 11.3474 7.40312C11.3101 7.46021 11.2554 7.50471 11.1908 7.53049C11.1262 7.55626 11.0549 7.56204 10.9868 7.54703C10.9187 7.53201 10.857 7.49695 10.8104 7.44666C8.72224 5.08977 5.6581 5.63359 5.6581 5.63359V7.28135C5.65831 7.34051 5.64141 7.39856 5.60931 7.44894C5.5772 7.49932 5.53117 7.54004 5.4764 7.5665C5.42163 7.59296 5.3603 7.60411 5.29932 7.59869C5.23834 7.59328 5.18014 7.57151 5.13128 7.53585L0.809739 4.40892C0.744492 4.3616 0.691538 4.30026 0.655067 4.22975C0.618596 4.15925 0.599609 4.08151 0.599609 4.00269C0.599609 3.92386 0.618596 3.84612 0.655067 3.77562C0.691538 3.70511 0.744492 3.64377 0.809739 3.59646Z" }) }) }));
}
function CommandBadge() {
    return (_jsx("span", { className: "mr-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-dc-background-base-lowest text-dc-text", children: _jsx("svg", { width: 5, height: 9, viewBox: "0 0 6 10", fill: "currentColor", "aria-hidden": true, children: _jsx("path", { d: "M4.61241 0L6 0.845294L1.38759 10L0 9.15471L4.61241 0Z" }) }) }));
}
