'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn, isImageUrl } from '../utils.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const FILL = 'absolute inset-0';
const OVERLAY = 'pointer-events-none opacity-0 transition-opacity duration-200 group-focus-within/sound:opacity-100 group-dc-hover/sound:opacity-100';
export function SoundButton({ name, emoji, playing, locked, unavailable, fresh, add, disabled, favorite, hovered, onPreview, onFavorite, className, ...props }) {
    const soundName = emoji && /\p{Emoji_Presentation}|\p{Extended_Pictographic}/u.test(emoji) && !isImageUrl(emoji) ? `${emoji} ${name}` : name;
    const action = add ? `Add ${soundName}` : `Play ${soundName}`;
    const showLock = locked === true || unavailable;
    const shade = _jsx("span", { className: cn(FILL, 'bg-dc-background-surface-highest opacity-80') });
    return (_jsxs("div", { "data-discord-hovered": hovered || undefined, className: cn('group/sound relative h-10 w-[148px] rounded-[8px] bg-dc-background-base-lower font-dc', className), children: [_jsx(Tooltip, { label: unavailable ? 'Requires higher Server Boost Level' : name, delay: unavailable ? 0 : 500, children: _jsxs("button", { type: "button", "aria-label": fresh ? `${action}, new` : action, disabled: disabled || unavailable, className: cn('dc-focus-ring relative flex size-full cursor-pointer items-center justify-center overflow-hidden rounded-[8px] border border-transparent bg-dc-background-mod-subtle motion-safe:active:not-focus-within:translate-y-0.5 disabled:cursor-default', fresh && 'bg-dc-background-mod-normal', playing ? 'border-dc-brand-500' : 'group-dc-hover/sound:border-dc-border-subtle'), ...props, children: [_jsxs("span", { className: "flex flex-1 items-center justify-center gap-2 overflow-hidden p-2", children: [emoji && _jsx(Emoji, { value: emoji, className: "size-5 shrink-0" }), _jsx("span", { className: cn('line-clamp-2 text-[12px]/[16px] font-medium break-words text-dc-text-strong', disabled && 'text-dc-text-muted', emoji && 'text-start'), children: name })] }), fresh && _jsx("span", { className: cn(FILL, 'pointer-events-none -translate-x-full bg-[linear-gradient(110deg,transparent_30%,var(--dc-background-mod-strong)_50%,transparent_70%)] motion-safe:translate-x-0 motion-safe:animate-[dc-new-sound_1.5s_ease-in-out_2_forwards]') }), _jsxs("span", { className: cn(FILL, 'flex items-center justify-center text-dc-interactive-text-active', !showLock && OVERLAY), children: [shade, add
                                    ? _jsxs("span", { className: "relative flex items-center gap-1 pr-1 text-[12px]/[16px] font-medium text-dc-text-strong", children: [_jsx(Icon, { name: "plus-small", size: 18, className: "text-dc-text-muted" }), "Add"] })
                                    : _jsx(Icon, { name: locked || unavailable ? 'lock' : 'play', size: 20, className: "relative" })] })] }) }), _jsxs("span", { className: cn(FILL, OVERLAY, 'flex items-center justify-between px-[9px]'), children: [_jsx(SoundButtonAction, { icon: "waveform", label: `Preview ${soundName}`, onClick: onPreview }), _jsx(SoundButtonAction, { icon: favorite ? 'star' : 'star-outline', label: `${favorite ? 'Unfavorite' : 'Favorite'} ${soundName}`, className: favorite ? 'text-dc-platform-gold' : undefined, onClick: onFavorite })] })] }));
}
function SoundButtonAction({ icon, label, className, onClick }) {
    return (_jsx(Tooltip, { label: label, children: _jsx("button", { type: "button", "aria-label": label, className: cn('dc-focus-ring pointer-events-auto flex cursor-pointer rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover', className), onClick: (event) => {
                event.stopPropagation();
                event.currentTarget.blur();
                onClick?.();
            }, children: _jsx(Icon, { name: icon, size: 16 }) }) }));
}
