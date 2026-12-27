'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { AvatarPile } from '../avatar-pile/index.js';
import { Badge } from '../badge/index.js';
import { Button } from '../button/index.js';
import { ChannelIcon } from '../channel-icon/index.js';
import { EmojiButton } from '../emoji-button/index.js';
import { Icon } from '../icon/index.js';
import { Markdown, MarkdownInline } from '../markdown/index.js';
import { ServerIcon } from '../server-icon/index.js';
import { Spinner } from '../spinner/index.js';
import { TextButton } from '../text-button/index.js';
import { Tooltip } from '../tooltip/index.js';
import profilePreviewImage from '../assets/profile-preview.js';
import streamStartedImage from '../assets/stream-started.js';
const SECTION_TITLES = {
    default: 'font-semibold text-dc-text',
    strong: 'font-semibold text-dc-text-strong',
    subtle: 'font-medium text-dc-text-subtle',
};
export function UserProfileSection({ title, variant = 'default', icon, children, className }) {
    return (_jsxs("section", { className: cn('flex flex-col gap-2 font-dc has-[>h2:only-child]:hidden', className), children: [_jsxs("h2", { className: cn('flex items-center gap-0.5 text-[12px]/[16px] select-none', SECTION_TITLES[variant]), children: [title, icon && _jsx(Icon, { name: icon, size: 12 })] }), children] }));
}
export function UserProfileCard({ className, ...props }) {
    return _jsx("div", { className: cn('relative shrink-0 rounded-[8px] bg-dc-user-profile-overlay-background p-2 font-dc dc-light:border dc-light:border-dc-border-muted group-data-[discord-theme=dark]/profile:border-0!', className), ...props });
}
export function UserProfileFriendRequest({ type, name, note, application, game, onAccept, onIgnore, className }) {
    return (_jsxs(UserProfileCard, { className: cn('flex flex-col gap-2 overflow-hidden px-3 py-2.5', className), children: [_jsxs("span", { className: "text-[14px]/[18px]", children: [_jsx("strong", { className: "font-semibold", children: name }), " sent you a ", game && application ? _jsx("strong", { className: "font-semibold", children: "Game Friend" }) : 'friend', " request", application && _jsxs(_Fragment, { children: [" from ", _jsx("img", { src: application.icon, alt: "", className: "inline-block size-4 rounded-[4px] align-bottom" }), " ", _jsx("strong", { className: "font-semibold", children: application.name })] }), "."] }), note && _jsx(RequestNote, { note: note }, JSON.stringify([name, application?.name, game, note])), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Button, { variant: type === 'modal' ? 'secondary' : 'primary', size: "sm", onClick: onAccept, children: "Accept" }), _jsx(Button, { variant: "secondary", size: "sm", onClick: onIgnore, children: "Ignore" })] })] }));
}
function RequestNote({ note }) {
    const [revealed, setRevealed] = useState(false);
    return (_jsxs("div", { className: "relative rounded-[4px] border border-dc-border-muted bg-dc-background-mod-subtle p-3", children: [!revealed && _jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: _jsx(Button, { variant: "secondary", size: "sm", icon: "eye", onClick: () => setRevealed(true), children: "View Request" }) }), _jsx("div", { className: cn('text-[16px]/[20px] font-medium', !revealed && 'invisible'), children: note })] }));
}
export function UserProfileProvisional({ game, gameIcon, onLearnMore, className }) {
    return (_jsx(UserProfileCard, { className: cn('p-3 group-data-[profile-type=sidebar]/profile:p-2', className), children: _jsx(UserProfileSection, { title: "Provisional Account", variant: "strong", icon: "circle-error", children: _jsxs("p", { className: "text-[12px]/[16px] text-dc-text", children: ["This ", game && _jsxs(_Fragment, { children: [_jsxs("strong", { className: "inline-block font-semibold", children: [gameIcon && _jsx("img", { src: gameIcon, alt: "", className: "ms-0.5 me-1 inline-block h-[1.33em] w-auto align-text-bottom" }), game] }), ' '] }), "user does not have a Discord account yet so some features may be limited. ", _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: onLearnMore, children: "Learn more" })] }) }) }));
}
const ABOUT_HEIGHT = 57.75;
export function UserProfileAbout({ children, clamped, onExpand, className }) {
    const textRef = useRef(null);
    const [isLong, setIsLong] = useState(false);
    useLayoutEffect(() => {
        const text = textRef.current;
        if (!text)
            return;
        const measure = () => setIsLong(text.scrollHeight > ABOUT_HEIGHT);
        measure();
        // In a popout it has no height until that opens.
        const size = new ResizeObserver(measure);
        size.observe(text);
        return () => size.disconnect();
    }, [children]);
    return (_jsxs("div", { className: className, children: [_jsx("div", { ref: textRef, onBlur: ({ currentTarget }) => (currentTarget.scrollTop = 0), className: cn('text-[14px]/[18px] wrap-break-word', clamped ? 'line-clamp-3 text-dc-text-strong' : 'text-dc-text'), children: _jsx(Markdown, { type: "bio", className: "text-[14px]/[18px]", children: children }) }), clamped && isLong && _jsx("button", { type: "button", className: "dc-focus-ring mt-4 block cursor-pointer rounded-[4px] font-dc text-[12px]/[16px] text-dc-text-strong hover:underline", onClick: onExpand, children: "View Full Bio" })] }));
}
const SHARED_ROW = '*:data-discord-text-button:min-w-[calc(50%-8px)] *:data-discord-text-button:flex-auto';
const ACTIVITY_SIZES = {
    sm: { card: '', label: '', body: 'gap-2', image: 'size-[60px]', smallImage: 'size-6', icon: 60, actions: SHARED_ROW },
    md: { card: '', label: 'text-[14px]/[18px]', body: 'gap-2', image: 'size-[60px]', smallImage: 'size-6', icon: 60, actions: SHARED_ROW },
    lg: { card: 'rounded-[12px] p-3', label: '', body: 'gap-3', image: 'size-[100px]', smallImage: 'size-8', icon: 100, actions: '' },
};
/** A name in the middle of a line. A button could not wrap with the text around it. */
function pressable(onPress) {
    return {
        role: 'button',
        tabIndex: 0,
        onClick: onPress,
        onKeyDown(event) {
            if (event.key !== 'Enter' && event.key !== ' ')
                return;
            event.preventDefault();
            onPress();
        },
    };
}
const CARD_LINK = 'dc-focus-ring max-w-full cursor-pointer text-left hover:underline';
function ActivityFrame({ size = 'sm', stacked, label, visual, details, footer, onAction, children, className }) {
    const { card, label: labelClass, body, actions } = ACTIVITY_SIZES[size];
    const buttons = children && _jsx("div", { className: cn('mt-1 flex flex-wrap items-center gap-2', actions), children: children });
    function openFromCard(event) {
        if (size !== 'lg' && event.target instanceof Element && !event.target.closest('button, a, [role="button"]'))
            onAction?.('open');
    }
    return (_jsxs("div", { className: cn('group/activity relative', stacked && 'pb-2', className), onClick: openFromCard, children: [_jsxs(UserProfileCard, { className: cn('z-1 flex flex-col gap-2', card, size !== 'lg' && 'cursor-pointer hover:bg-dc-user-profile-overlay-background-hover', stacked && 'shadow-dc-low transition-transform duration-200 ease-in-out group-hover/activity:-translate-y-0.5 group-focus-within/activity:-translate-y-0.5'), children: [size !== 'lg' && _jsx("button", { type: "button", "aria-label": "View All Activity", className: "dc-focus-ring pointer-events-none absolute inset-0 rounded-[8px]", onClick: () => onAction?.('open') }), _jsxs("div", { className: "flex justify-between gap-1", children: [_jsx("span", { className: cn('flex min-w-0 items-center gap-1 text-[12px]/[16px] font-medium text-dc-text-strong', labelClass), children: label }), _jsx(Tooltip, { label: "More", children: _jsx("button", { type: "button", "aria-label": "More", onClick: () => onAction?.('more'), className: "dc-focus-ring mr-1 flex cursor-pointer items-center rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover", children: _jsx(Icon, { name: "more-horizontal", size: 16 }) }) })] }), _jsxs("div", { className: cn('flex', body), children: [visual, details && (_jsxs("div", { className: "flex min-w-0 flex-1 flex-col justify-center gap-1 text-[12px]/[16px] text-dc-text", children: [details, size === 'lg' && buttons] }))] }), footer, (size !== 'lg' || !details) && buttons] }), stacked && _jsx("button", { type: "button", "aria-label": "View More", onClick: () => onAction?.('open'), className: "dc-focus-ring absolute inset-x-2 top-[calc(100%-8px)] h-2 cursor-pointer overflow-hidden transition-[height,translate] duration-200 ease-in-out group-hover/activity:h-3 group-hover/activity:-translate-y-0.5 group-focus-within/activity:h-3 group-focus-within/activity:-translate-y-0.5", children: _jsx("span", { className: "absolute inset-x-0 bottom-0 h-6 rounded-[8px] border-dc-border-muted bg-dc-user-profile-overlay-background hover:bg-dc-user-profile-overlay-background-hover dc-light:border group-data-[discord-theme=dark]/profile:border-0!" }) })] }));
}
const textClass = (size) => (size === 'lg' ? 'block' : 'block truncate');
export function UserProfileActivity({ label, platformIcon, title, details = [], artists, onTrack, onArtist, image, smallImage, elapsed, timeIcon = 'game-controller', newPlayer, streak, tags = [], party, progress, size = 'sm', ...props }) {
    const { image: imageClass, smallImage: smallImageClass, icon } = ACTIVITY_SIZES[size];
    const [failedImage, setFailedImage] = useState();
    const hasImage = image !== undefined && failedImage !== image;
    const Picture = hasImage ? 'button' : 'span';
    const isSong = Boolean(onTrack || artists?.length);
    const Lines = hasImage && !isSong ? 'button' : 'div';
    return (_jsx(ActivityFrame, { size: size, label: _jsxs(_Fragment, { children: [_jsx("span", { className: "truncate", children: label }), platformIcon && _jsx(Icon, { name: platformIcon, size: 12, className: "shrink-0 text-dc-icon-muted" })] }), visual: _jsxs(Picture, { ...(hasImage && { type: 'button', 'aria-label': title, onClick: () => props.onAction?.('picture') }), className: cn('relative shrink-0', hasImage && IMAGE_HOVER, imageClass, hasImage && platformIcon === 'crunchyroll-neutral' && 'aspect-2/3 h-auto self-start'), children: [hasImage ? _jsx("img", { className: cn('size-full rounded-[8px] object-cover', smallImage && ACTIVITY_CUTOUT[size === 'lg' ? 'lg' : 'sm']), src: image, alt: "", onError: () => setFailedImage(image) }) : _jsx(Icon, { name: "unknown-game", size: icon, className: "text-white dc-light:text-black" }), smallImage && _jsx("img", { className: cn('absolute -right-1 -bottom-1 rounded-full object-cover', smallImageClass), src: smallImage, alt: "" })] }), details: _jsxs(_Fragment, { children: [_jsxs(Lines, { ...(Lines === 'button' && { type: 'button', onClick: () => props.onAction?.('title') }), className: cn('block overflow-hidden', Lines === 'button' && [CARD_LINK, 'w-max']), children: [_jsx("span", { className: cn(textClass(size), 'text-[14px]/[18px] font-semibold'), children: isSong ? _jsx("button", { type: "button", className: "dc-focus-ring max-w-full cursor-pointer truncate align-top hover:underline", onClick: onTrack, children: title }) : title }), artists && artists.length > 0 && _jsx("span", { className: textClass(size), children: artists.map((artist, index) => (_jsxs("span", { children: [index > 0 && ', ', _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer hover:underline", onClick: () => onArtist?.(artist), children: artist })] }, artist))) }), details.map((line) => _jsx("span", { className: textClass(size), children: line }, line))] }), (elapsed || party || newPlayer || streak !== undefined || tags.length > 0) && (_jsxs("div", { className: "flex flex-wrap items-center gap-x-2", children: [party && _jsxs("span", { className: "flex max-w-full items-center gap-1 text-dc-text-subtle", children: [_jsx(Icon, { name: "group", size: 12, className: "shrink-0" }), _jsx("span", { className: "truncate", children: party })] }), elapsed && _jsxs("span", { className: "flex items-center gap-1 text-dc-text-feedback-positive", children: [_jsx(Icon, { name: timeIcon, size: 12 }), elapsed] }), newPlayer && _jsxs("span", { className: "flex max-w-full items-center gap-1 text-dc-text-subtle", children: [_jsx(Icon, { name: "new-user-simple", size: 12, className: "shrink-0" }), _jsx("span", { className: "truncate", children: "New Player" })] }), streak !== undefined && _jsxs("span", { className: "flex max-w-full items-center gap-1 text-dc-text-subtle", "aria-label": `${streak} day streak`, children: [_jsx(Icon, { name: "flash", size: 12, className: "shrink-0" }), _jsxs("span", { className: "truncate", children: [streak, "x Streak"] })] }), tags.map(({ icon: tagIcon, label: text }) => _jsxs("span", { className: "flex max-w-full items-center gap-1 text-dc-text-subtle", children: [_jsx(Icon, { name: tagIcon, size: 12, className: "shrink-0" }), _jsx("span", { className: "truncate", children: text })] }, text))] })), progress && (_jsxs("div", { className: "flex items-center gap-2 font-dc-mono", children: [progress.elapsed, _jsx("span", { role: "progressbar", "aria-label": "Playback progress", "aria-valuenow": progress.percent, "aria-valuetext": `${progress.elapsed} of ${progress.duration}`, className: "h-0.5 flex-1 rounded-[2px] bg-dc-background-mod-normal", children: _jsx("span", { className: "block h-full min-w-1 rounded-[inherit] bg-dc-interactive-text-active", style: { width: `${progress.percent}%` } }) }), progress.duration] }))] }), ...props }));
}
const IMAGE_HOVER = "cursor-pointer after:absolute after:inset-0 after:rounded-[8px] after:bg-black after:opacity-0 after:transition-opacity after:duration-170 after:ease-[ease] after:content-[''] hover:after:opacity-20";
const ACTIVITY_CUTOUT = {
    sm: 'mask-[radial-gradient(circle_at_52px_52px,transparent_13.5px,#000_14px)]',
    lg: 'mask-[radial-gradient(circle_at_88px_88px,transparent_19.5px,#000_20px)]',
};
const VOICE_CIRCLES = [
    [{ left: 15, top: 15, size: 28 }],
    [{ left: 7, top: 7, size: 20 }, { left: 25, top: 25, size: 26 }],
    [{ left: 10, top: 5, size: 18 }, { left: 31, top: 15, size: 22 }, { left: 5, top: 29, size: 24 }],
    [{ left: 5, top: 5, size: 22 }, { left: 33, top: 7, size: 18 }, { left: 7, top: 33, size: 18 }, { left: 31, top: 31, size: 22 }],
];
const LARGE_VOICE_CIRCLES = [
    [{ left: 23, top: 23, size: 52 }],
    [{ left: 13, top: 13, size: 32 }, { left: 41, top: 41, size: 44 }],
    [{ left: 14, top: 9, size: 31 }, { left: 53, top: 27, size: 34 }, { left: 11, top: 52, size: 36 }],
    [{ left: 10, top: 10, size: 36 }, { left: 57, top: 10, size: 31 }, { left: 10, top: 57, size: 31 }, { left: 52, top: 52, size: 36 }],
];
const VOICE_ICON = 'relative top-px mr-0.5 inline align-baseline text-dc-text';
function VoiceChannel({ size, channel, serverName, label, private: isPrivate, ageRestricted, onAction }) {
    return (_jsxs("div", { className: "overflow-hidden", children: [_jsxs("span", { className: "block text-[14px]/[18px] font-semibold break-all", children: [label === 'In a call'
                        ? _jsx(Icon, { name: "phone-call", size: 12, className: VOICE_ICON })
                        : _jsx(ChannelIcon, { type: label === 'In a stage' ? 'stage' : 'voice', private: isPrivate, ageRestricted: ageRestricted, size: 12, className: VOICE_ICON }), _jsx("span", { ...pressable(() => onAction?.('channel')), className: CARD_LINK, children: channel })] }), serverName && _jsxs("button", { type: "button", className: cn(textClass(size), CARD_LINK, 'w-max wrap-anywhere'), onClick: () => onAction?.('server'), children: ["in ", serverName] })] }));
}
function VoiceStatus({ status, onEditStatus, size }) {
    if (!status && !onEditStatus)
        return null;
    const text = (_jsx("span", { className: cn(textClass(size), 'w-max max-w-full text-dc-text-subtle [&_strong]:font-semibold group-hover/status:max-w-[calc(100%-16px)] group-focus-within/status:max-w-[calc(100%-16px)]'), children: status ? _jsx(MarkdownInline, { type: "voice-status", children: status }) : 'Set a channel status' }));
    if (!onEditStatus)
        return text;
    return (_jsxs("button", { type: "button", onClick: onEditStatus, className: "group/status dc-focus-ring flex w-max max-w-full cursor-pointer items-center gap-1 text-left hover:underline", children: [text, _jsx(Icon, { name: "pencil", size: 12, className: cn('shrink-0 text-dc-text-subtle', status && 'invisible group-hover/status:visible group-focus-within/status:visible') })] }));
}
export function UserProfileVoiceActivity({ label = 'In voice', channel, serverName, private: isPrivate, ageRestricted, users, own, status, onEditStatus, size = 'sm', ...props }) {
    const isLarge = size === 'lg';
    const circles = (isLarge ? LARGE_VOICE_CIRCLES : VOICE_CIRCLES)[users.length > 3 ? 3 : users.length === 3 ? 2 : users.length === 2 ? 1 : 0];
    const hidden = users.length - circles.length + 1;
    const hiddenIndex = users.length <= 4 ? -1 : hidden >= 10 ? 3 : 1;
    return (_jsx(ActivityFrame, { size: size, label: _jsxs(_Fragment, { children: [_jsx("span", { className: "truncate", children: label }), own && _jsx(Tooltip, { label: label === 'In a call' ? 'Only visible to people with access to this chat' : 'Only visible to people with access to this channel', children: _jsx(Icon, { name: "circle-information", size: 12, className: "shrink-0" }) })] }), visual: _jsx("span", { className: cn("relative shrink-0 rounded-[8px] border border-dc-border-subtle bg-dc-card-background before:absolute before:inset-0 before:rounded-[inherit] before:bg-dc-background-mod-subtle before:content-[''] group-data-themed/profile:bg-dc-background-mod-strong group-data-themed/profile:before:hidden group-data-themed/profile:group-data-[discord-theme=light]/profile:bg-white/52", ACTIVITY_SIZES[size].image), children: circles.map(({ left, top, size: circle }, index) => {
                const style = { left, top, width: circle, height: circle };
                const user = users[index];
                const shape = cn('absolute rounded-full shadow-dc-high outline-2 outline-dc-background-surface-highest group-data-themed/profile:outline-white/24 group-data-themed/profile:group-data-[discord-theme=light]/profile:outline-white/72', isLarge && 'outline-3');
                if (index === hiddenIndex)
                    return _jsx("span", { className: cn(shape, 'flex items-center justify-center bg-dc-background-surface-highest text-[10px]/[12px] font-semibold outline-0 group-data-themed/profile:bg-white/24 group-data-themed/profile:group-data-[discord-theme=light]/profile:bg-white/72'), style: { ...style, width: circle + 2, height: circle + 2 }, children: hidden > 99 ? '>99' : `+${hidden}` }, "more");
                return user && _jsx(Tooltip, { label: user.name, children: _jsx("img", { className: cn(shape, 'object-cover'), style: style, src: user.avatar, alt: "" }) }, user.name);
            }) }), details: _jsxs(_Fragment, { children: [_jsx(VoiceChannel, { size: size, channel: channel, serverName: serverName, label: label, private: isPrivate, ageRestricted: ageRestricted, onAction: props.onAction }), label !== 'In a call' && label !== 'In a stage' && _jsx(VoiceStatus, { status: status, onEditStatus: onEditStatus, size: size })] }), ...props }));
}
export function UserProfileStreamActivity({ game, preview, channel, serverName, serverIcon, users, loading, disabledReason, size = 'sm', ...props }) {
    const isLarge = size === 'lg';
    return (_jsx(ActivityFrame, { size: size, label: _jsxs(_Fragment, { children: [_jsx("span", { className: "truncate", children: game ? `Streaming ${game}` : 'Streaming' }), _jsx(Badge, { variant: "notification", children: "Live" })] }), visual: loading ? _jsx("span", { className: cn('flex items-center justify-center', isLarge ? 'size-[100px] shrink-0' : 'aspect-video w-full'), children: _jsx(Spinner, {}) }) : _jsxs("button", { type: "button", "aria-label": "Watch Stream", "aria-disabled": Boolean(disabledReason), onClick: disabledReason ? undefined : () => props.onAction?.('watch'), className: cn('dc-focus-ring group/preview relative flex cursor-pointer flex-col items-center', (preview || isLarge) && 'justify-center', isLarge ? 'size-[100px] shrink-0' : 'aspect-video w-full', disabledReason && 'cursor-not-allowed'), children: [preview ? _jsx("img", { className: "size-full rounded-[8px] bg-dc-background-base-lowest object-contain", src: preview, alt: "" }) : _jsx("img", { className: "w-full rounded-[8px]", src: streamStartedImage, alt: "" }), !preview && !isLarge && _jsx("span", { className: "mt-2 text-[14px]/[18px] font-medium", children: disabledReason === 'No permission' ? disabledReason : 'Stream just started. Get in here!' }), !isLarge && _jsx("span", { className: "absolute rounded-[8px] bg-dc-opacity-black-60 px-4 py-[7px] text-[14px]/[18px] font-medium text-white opacity-0 transition-opacity duration-170 ease-[ease] group-hover/preview:opacity-100", children: disabledReason ?? 'Watch Stream' })] }), details: isLarge && (_jsxs(_Fragment, { children: [_jsx(VoiceChannel, { size: size, channel: channel, serverName: serverName, onAction: props.onAction }), _jsx(AvatarPile, { users: users, max: 3, size: 16, countColor: "muted" })] })), footer: !isLarge && (_jsxs(_Fragment, { children: [_jsx("hr", { className: "border-dc-user-profile-border" }), _jsxs("div", { className: "flex items-center gap-1 text-[12px]/[16px] text-dc-text-subtle", children: [_jsx(Tooltip, { label: serverName, children: _jsx("button", { type: "button", "aria-label": serverName, className: "dc-focus-ring cursor-pointer rounded-[4px]", onClick: () => props.onAction?.('server'), children: _jsx(ServerIcon, { name: serverName, src: serverIcon, size: 16, className: "rounded-[4px]" }) }) }), _jsx(Icon, { name: "chevron-small-right", size: 12 }), _jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-0.5", children: [_jsx(Icon, { name: "voice-normal", size: 12, className: "shrink-0" }), _jsx("button", { type: "button", className: cn(CARD_LINK, 'truncate'), onClick: () => props.onAction?.('channel'), children: channel })] }), _jsx(AvatarPile, { users: users, max: 3, size: 16, countColor: "subtle" })] })] })), ...props }));
}
export function UserProfileCommands({ commands, onSelect, className }) {
    return (_jsx("div", { className: cn('flex flex-wrap gap-1.5', className), children: commands.map(({ name, description }) => {
            const button = _jsx(Button, { variant: "secondary", size: "sm", onClick: () => onSelect?.(name), children: `/${name}` }, name);
            return description ? _jsx(Tooltip, { label: description, children: button }, name) : button;
        }) }));
}
export function UserProfileMemberSince({ date, serverDate, serverName = '', serverIcon, className }) {
    const item = 'flex items-center gap-1';
    return (_jsxs("div", { className: cn('flex items-center gap-2 text-[14px]/[18px] text-dc-text', className), children: [_jsxs("span", { className: item, children: [serverDate && _jsx(Tooltip, { label: "Discord", children: _jsx(Icon, { name: "clyde", size: 16, className: "text-dc-text-subtle" }) }), date] }), serverDate && (_jsxs(_Fragment, { children: [_jsx("span", { className: "size-1 rounded-full bg-dc-text-subtle" }), _jsxs("span", { className: item, children: [_jsx(Tooltip, { label: serverName, children: _jsx(ServerIcon, { name: serverName, src: serverIcon, size: 16, className: "rounded-[4px]" }) }), serverDate] })] }))] }));
}
function connectionDetail(detail, platform) {
    const { label, image, tag } = typeof detail === 'string' ? { label: detail } : detail;
    return _jsxs("span", { className: cn('mt-1 flex items-center', tag && 'rounded-[12px] px-2 py-px', tag && (platform === 'PayPal' ? 'bg-dc-status-positive-background text-white' : 'bg-dc-background-mod-subtle')), children: [image && _jsx("img", { className: "mr-1 size-[18px]", src: image, alt: "" }), label] }, label);
}
export function UserProfileConnections({ connections, onAdd, className }) {
    return (_jsxs("div", { className: cn('flex flex-col gap-4', className), children: [connections.map(({ name, platform, href, image, round, memberSince, details = [] }) => {
                const nameLabel = _jsx(Tooltip, { label: name, whenTruncated: true, children: _jsx("span", { className: "truncate", children: name }) });
                return (_jsxs("div", { className: "flex gap-2", children: [_jsx(Tooltip, { label: platform, children: _jsx("span", { className: "flex size-6 shrink-0 items-center justify-center rounded-[8px] border border-dc-border-subtle bg-white", children: _jsx("img", { className: cn('size-[18px]', round && 'rounded-full'), src: image, alt: "" }) }) }), _jsxs("div", { className: "flex min-w-0 flex-col justify-center gap-1", children: [_jsxs("div", { className: "text-dc-text", children: [_jsx("span", { className: "flex min-w-0 items-center gap-0.5 text-[14px]/[18px]", children: href ? _jsxs("a", { href: href, "aria-label": `${platform}, ${name}, Open in Browser`, className: "dc-focus-ring flex min-w-0 items-center gap-0.5 rounded-[4px] hover:underline", children: [nameLabel, _jsx(Icon, { name: "link-external-small", size: 16, className: "shrink-0" })] }) : nameLabel }), memberSince && _jsxs("span", { className: "block text-[12px]/[16px]", children: ["Member since ", memberSince] })] }), details.length > 0 && _jsx("div", { className: "flex flex-wrap items-center gap-x-2 overflow-hidden text-[10px]/[12px] text-dc-text", children: details.map((detail) => connectionDetail(detail, platform)) })] })] }, `${platform}:${name}`));
            }), onAdd && _jsxs("button", { type: "button", className: "dc-focus-ring flex cursor-pointer items-center gap-0.5 self-start rounded-[4px] text-[12px]/[16px] font-medium text-dc-text-muted transition-colors duration-50 ease-in hover:text-dc-interactive-text-hover hover:duration-150 hover:ease-out", onClick: onAdd, children: [_jsx(Icon, { name: "plus-small", size: 18 }), "Add Connection"] })] }));
}
export function UserProfileNote({ autoFocus, className, ...props }) {
    return _jsx("textarea", { "data-discord-autofocus": autoFocus ?? false, "aria-label": "Note", placeholder: "Click to add a note", maxLength: 256, rows: 1, className: cn('-mx-[7px] -my-[5px] block field-sizing-content cursor-pointer resize-none rounded-[8px] bg-transparent px-[7px] py-[5px] font-dc text-[14px]/[18px] text-dc-text -outline-offset-1 outline-dc-border-strong transition-[background-color] duration-200 placeholder:text-dc-text-muted placeholder:italic not-focus:not-hover:outline-none hover:bg-dc-input-background hover:outline focus:cursor-text focus:bg-dc-input-background focus:-outline-offset-2 focus:outline-2 focus:outline-dc-input-border-active', className), ...props });
}
export function UserProfileCommand({ name, description, className, ...props }) {
    return (_jsxs("button", { type: "button", className: cn('dc-focus-ring flex w-full cursor-pointer flex-col gap-1 rounded-[12px] bg-dc-background-mod-subtle p-3 text-left font-dc hover:bg-dc-background-mod-normal', className), ...props, children: [_jsx("span", { className: "text-[16px]/[20px] font-semibold text-dc-text-strong", children: `/${name}` }), _jsx("span", { className: "text-[14px]/[18px] text-dc-text-subtle", children: description })] }));
}
export function UserProfilePermission({ icon, title, children, className }) {
    return (_jsxs("div", { className: cn('flex items-center gap-5 font-dc', className), children: [_jsx("span", { className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-dc-background-mod-muted text-dc-text", children: _jsx(Icon, { name: icon, size: 20 }) }), _jsxs("div", { className: "flex min-w-0 flex-col gap-1", children: [_jsx("h3", { className: "text-[12px]/[16px] font-semibold text-dc-text-strong", children: title }), _jsx("p", { className: "text-[14px]/[18px] text-dc-text", children: children })] })] }));
}
export function UserProfileHidden({ user, reason, onShow, onDontShowAgain, className }) {
    function showAlways() {
        onDontShowAgain?.();
        onShow?.();
    }
    return (_jsxs("div", { className: cn('relative h-full', className), children: [_jsx("img", { className: "size-full object-contain object-top opacity-30 blur-[5px]", src: profilePreviewImage, alt: "" }), _jsxs("div", { className: "absolute top-1/2 left-1/2 flex w-4/5 -translate-1/2 flex-col items-center gap-4 text-center", children: [_jsxs("div", { className: "flex flex-col items-center gap-2", children: [_jsxs("span", { className: "relative", children: [_jsx("img", { className: "size-14 rounded-full object-cover", src: user.avatar, alt: "" }), _jsx("span", { className: "absolute -right-2 -bottom-2 rounded-full bg-dc-background-mod-normal p-1", children: _jsx(Icon, { name: reason === 'blocked' ? 'deny' : 'eye-slash', size: 24 }) })] }), _jsx("h2", { className: "text-[20px]/[24px] font-semibold text-dc-text", children: "Show Profile?" }), _jsxs("p", { className: "text-[14px]/[18px] font-medium text-dc-text", children: ["You ", reason, " ", _jsx("strong", { className: "font-semibold", children: user.name }), ", so just making sure. They won't be notified, and will still be ", reason] })] }), _jsxs("div", { className: "flex flex-col items-center gap-2", children: [_jsx(Button, { variant: "primary", size: "sm", onClick: onShow, children: "Yes, show profile" }), reason === 'ignored' && _jsx(TextButton, { size: "sm", onClick: showAlways, children: "Don't show this again" })] })] })] }));
}
export function UserProfileHiddenNotice({ reason, onUnignore, className }) {
    return (_jsxs(UserProfileCard, { className: cn('flex items-center gap-2 p-4 text-[14px]/[18px] font-semibold text-dc-text', className), children: ["You ", reason, " them", reason === 'ignored' && _jsxs(_Fragment, { children: [_jsx("span", { children: "\u2022" }), _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: onUnignore, children: "Unignore" })] })] }));
}
export function UserProfileGameCollection({ games, size = 'sm', onClick, className }) {
    const hiddenCount = games.length - 4;
    return (_jsxs(UserProfileCard, { className: cn('flex items-center justify-between hover:bg-dc-user-profile-overlay-background-hover', className), children: [_jsx("button", { type: "button", onClick: onClick, className: cn("dc-focus-ring cursor-pointer rounded-[4px] text-[12px]/[16px] font-medium text-dc-text-strong after:absolute after:inset-0 after:content-['']", size === 'md' && 'text-[14px]/[18px]'), children: "Game Collection" }), _jsx("span", { className: "flex gap-1", children: games.slice(0, 4).map(({ name, image }, index) => (_jsxs("span", { className: "relative size-6 overflow-hidden rounded-[4px] bg-dc-background-mod-strong group-data-themed/profile:bg-dc-opacity-white-24 group-data-themed/profile:group-data-[discord-theme=light]/profile:bg-dc-opacity-black-32", children: [_jsx("img", { className: cn('size-auto max-h-full max-w-full rounded-[4px]', index === 3 && hiddenCount > 0 && 'opacity-50'), src: image, alt: name }), index === 3 && hiddenCount > 0 && _jsxs("span", { className: "absolute inset-0 flex items-center justify-center bg-black/60 text-[12px]/[16px] font-medium text-dc-neutral-9", children: ["+", hiddenCount] })] }, name))) })] }));
}
export function UserProfileWishlist({ items, onSelect, onGift, onViewAll, className }) {
    if (!items.length)
        return null;
    return (_jsxs(UserProfileCard, { className: cn('flex flex-col gap-2', className), children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("h2", { className: "text-[14px]/[18px] font-medium text-dc-text", children: "Wishlist" }), items.length > 3 && _jsx(TextButton, { variant: "secondary", size: "xs", className: "font-normal", onClick: onViewAll, children: "View All" })] }), _jsx("div", { className: "flex gap-[calc(50%-117px)]", children: items.slice(0, 3).map(({ name, image }) => (_jsxs("div", { className: "group/item relative", children: [_jsx("button", { type: "button", "aria-label": `${name}, view details`, onClick: () => onSelect?.(name), className: "dc-focus-ring relative block size-[78px] cursor-pointer overflow-hidden rounded-[8px] bg-dc-background-mod-subtle shadow-[0_0_16px_0_rgb(0_0_0/0.08)] group-data-themed/profile:bg-dc-background-mod-normal after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-dc-border-muted after:content-[''] group-data-themed/profile:group-data-[discord-theme=light]/profile:bg-dc-opacity-white-24", children: _jsx("img", { className: "size-full object-contain", src: image, alt: "" }) }), _jsx(Button, { variant: "primary", size: "sm", icon: "gift", fullWidth: true, className: "absolute inset-x-1 bottom-1 w-auto opacity-0 group-hover/item:opacity-100 focus-visible:opacity-100", onClick: () => onGift?.(name), children: "Gift" })] }, name))) })] }));
}
export function UserProfileMessageField({ className, onSend, onEmoji, onKeyDown, ...props }) {
    async function sendOnEnter(event) {
        onKeyDown?.(event);
        if (event.defaultPrevented || event.key !== 'Enter' || event.nativeEvent.isComposing || !onSend)
            return;
        const input = event.currentTarget;
        const draft = input.value;
        if (!draft.trim())
            return;
        try {
            await onSend(draft.trim());
            if (props.value === undefined && input.value === draft)
                input.value = '';
        }
        catch {
            // Keep the draft when Discord fails to send it.
        }
    }
    return (_jsxs("div", { className: cn('flex h-[46px] items-center rounded-[8px] border border-dc-input-border bg-dc-input-background pr-3 pl-[15px] font-dc group-data-themed/profile:h-11 group-data-themed/profile:border-0 group-data-themed/profile:bg-dc-opacity-white-12 group-data-themed/profile:group-data-[discord-theme=light]/profile:bg-dc-opacity-black-8', className), children: [_jsx("input", { className: "min-w-0 flex-1 bg-transparent text-[14px]/[18px] text-dc-text outline-none placeholder:text-dc-text-muted", onKeyDown: sendOnEnter, ...props }), _jsx(EmojiButton, { onClick: onEmoji })] }));
}
