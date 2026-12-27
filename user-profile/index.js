'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { UserProfileEffect } from './user-profile-header.js';
import { userProfileTheme } from './user-profile-theme.js';
export { UserProfileEffect, UserProfileStatusBubble, UserProfileActionButton, UserProfileHeader, UserProfileNames } from './user-profile-header.js';
export { UserProfileFriendRequest, UserProfileSection, UserProfileCard, UserProfileProvisional, UserProfileAbout, UserProfileActivity, UserProfileVoiceActivity, UserProfileStreamActivity, UserProfileCommands, UserProfileCommand, UserProfilePermission, UserProfileHidden, UserProfileHiddenNotice, UserProfileGameCollection, UserProfileWishlist, UserProfileMemberSince, UserProfileConnections, UserProfileNote, UserProfileMessageField } from './user-profile-sections.js';
export { USER_PROFILE_FRIEND_BUTTONS } from './user-profile-friend-button.js';
/** The colored edge is around the 300 pixels of the profile. */
const SURFACES = {
    popout: { outer: 'max-h-[calc(100vh-20px)] w-[300px] rounded-[8px] bg-dc-background-surface-high shadow-[0_0_0_1px_var(--dc-border-subtle),var(--dc-shadow-high)] data-themed:shadow-[0_0_0_1px_var(--dc-user-profile-border),var(--dc-shadow-high)]', inner: 'gap-2 pb-1', themed: 'w-[304px] p-0.5' },
    sidebar: { outer: 'w-[304px] rounded-[8px] bg-dc-chat-background p-0.5 shadow-[0_0_0_1px_var(--dc-border-subtle)] data-themed:shadow-[0_0_0_1px_var(--dc-user-profile-border)]', inner: 'h-full', themed: '' },
    modal: { outer: 'w-[962px] max-w-full rounded-[16px] bg-dc-background-base-lower', inner: 'overflow-visible rounded-[inherit]', themed: 'bg-(--dc-profile-modal)' },
};
/** For the part of a popout or sidebar that scrolls: its foot fades out until the end. */
export const USER_PROFILE_FADE = 'mask-[linear-gradient(#000,#000),linear-gradient(#000_50%,transparent)] mask-no-repeat [mask-position:top,bottom] [mask-size:100%_100%,100%_0] [animation:dc-profile-fade_linear_both] [animation-range:max(0px,calc(100%-32px))_100%] [animation-timeline:scroll(self)]';
const GRADIENTS = {
    popout: 'bg-[linear-gradient(var(--dc-profile-primary)_105px,var(--dc-profile-secondary))]',
    sidebar: 'bg-[linear-gradient(var(--dc-profile-primary)_105px,var(--dc-profile-secondary)_calc(100%-72px))]',
};
const MODAL_GRADIENT = 'bg-[linear-gradient(color-mix(in_oklab,var(--dc-profile-overlay)_80%,var(--dc-profile-modal)),color-mix(in_oklab,var(--dc-profile-overlay)_20%,var(--dc-profile-modal))_300px)]';
export function UserProfile({ type, colors, privateProfile, effect, className, style, children, ...props }) {
    const { outer, inner, themed } = SURFACES[type];
    const look = colors && userProfileTheme(colors);
    return (_jsxs("article", { "data-profile-type": type, "data-discord-theme": look?.theme, "data-themed": look && '', className: cn('group/profile relative flex flex-col font-dc text-dc-text', outer, look && [themed, type !== 'modal' && GRADIENTS[type]], className), style: { ...look?.style, ...style }, ...props, children: [_jsxs("div", { className: cn('isolate flex min-h-0 flex-1 flex-col overflow-hidden rounded-[8px]', (look || type === 'sidebar') && 'rounded-[6px]', inner, look && (type === 'modal' ? MODAL_GRADIENT : 'bg-(--dc-profile-overlay)')), children: [privateProfile && (_jsxs("div", { className: cn('relative z-3 flex shrink-0 items-center justify-center gap-1 bg-dc-background-surface-higher p-2', type === 'popout' && '-mb-2', type === 'modal' && 'h-12 rounded-t-[inherit]', look && type === 'popout' && 'bg-[linear-gradient(var(--dc-profile-primary),var(--dc-profile-secondary))] bg-size-[100%_600px]', look && type === 'modal' && 'bg-[linear-gradient(color-mix(in_oklab,var(--dc-profile-overlay)_65%,var(--dc-profile-primary)),color-mix(in_oklab,var(--dc-profile-overlay)_60%,var(--dc-profile-primary)))]'), children: [_jsx(Icon, { name: "lock", size: 16 }), _jsx("span", { className: "text-[14px]/[2px] font-semibold", children: "Private Profile" })] })), children] }), effect && type !== 'modal' && _jsx(UserProfileEffect, { image: effect, className: cn('rounded-[inherit]', look && 'inset-0.5 rounded-none') })] }));
}
const PANEL_GRADIENT = 'group-data-themed/profile:bg-[linear-gradient(var(--dc-profile-primary),var(--dc-profile-primary)_140px,var(--dc-profile-secondary))]';
export function UserProfilePanel({ header, className, children, ...props }) {
    return (_jsxs("div", { className: cn('relative isolate flex min-h-0 w-[min(max(300px,45.5vw-43.68px),400px)] max-[928px]:w-[min(max(300px,45.5vw),400px)] shrink-0 flex-col rounded-t-[16px] bg-dc-background-surface-high shadow-dc-medium outline-1 outline-dc-border-muted before:absolute before:inset-0 before:-z-1 before:rounded-[inherit] group-data-themed/profile:before:bg-(--dc-profile-overlay)', PANEL_GRADIENT, className), ...props, children: [header, _jsx("div", { className: "dc-scrollbar-thin dc-scrollbar-fade -mt-1 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto pt-1 pr-6 pb-8 pl-8 [scrollbar-gutter:stable]", children: children })] }));
}
