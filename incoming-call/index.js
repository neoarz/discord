'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { cn } from '../utils.js';
import { Avatar } from '../avatar/index.js';
import { serverInitials } from '../server-icon/index.js';
import { Button } from '../button/index.js';
import { CallControlsButton } from '../call-controls/index.js';
const BOX_CLASS = 'box-border flex flex-col items-center rounded-[8px] bg-dc-background-surface-high p-4 font-dc shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]';
const RING_CLASS = 'after:pointer-events-none after:absolute after:-inset-[3px] after:rounded-full after:border-[3px] after:border-dc-interactive-text-active motion-safe:after:animate-dc-incoming-call';
export function IncomingCall({ name, avatar, serverName, cameraAvailable = true, canStream = true, cameraMenu, video, preview, onDismiss, onJoin, onJoinWithVideo, onPreview, className, ...props }) {
    useEffect(() => {
        if (!onDismiss)
            return;
        const dismiss = (event) => {
            if (event.key === 'Escape')
                onDismiss();
        };
        window.addEventListener('keydown', dismiss);
        return () => window.removeEventListener('keydown', dismiss);
    }, [onDismiss]);
    const title = serverName ? `${name}, ${serverName}` : name;
    const canVideo = video && cameraAvailable;
    const pictureClass = cn(RING_CLASS, !preview && 'my-4');
    const picture = !avatar ? (_jsx("span", { className: cn('relative flex shrink-0 items-center justify-center rounded-full bg-dc-background-base-low text-[24px] text-dc-text', preview ? 'size-10' : 'size-20', pictureClass), children: _jsx("span", { className: "truncate", children: serverInitials(serverName ?? name) }) })) : _jsx(Avatar, { src: avatar, size: preview ? 40 : 80, className: pictureClass });
    const status = video ? 'Incoming Video Call...' : 'Incoming Call...';
    const buttons = (_jsxs("div", { className: "flex gap-2", children: [_jsx(CallControlsButton, { icon: "x-small", label: "Dismiss", variant: "disconnect", wide: true, onClick: onDismiss }), canVideo && _jsx(CallControlsButton, { icon: "video", menu: cameraMenu, disabled: !canStream, label: !canStream ? 'You can’t stream into this channel.' : serverName ? 'Connect to Video' : 'Join Video Call', variant: "join", wide: true, onClick: onJoinWithVideo }), _jsx(CallControlsButton, { icon: "phone-call", label: serverName ? 'Connect' : 'Join Call', variant: "join", wide: true, onClick: onJoin })] }));
    if (preview) {
        return (_jsxs("div", { role: "dialog", "aria-label": status, "data-discord-theme": "dark", className: cn(BOX_CLASS, 'relative h-[267px] w-[475px] justify-end overflow-hidden', className), ...props, children: [_jsx("span", { className: "absolute inset-0 bg-dc-background-mod-normal after:absolute after:inset-0 after:bg-[linear-gradient(#18191c,transparent_84px,transparent_183px,#18191c)]", children: _jsx("img", { className: "size-full object-cover", src: preview, alt: "" }) }), _jsxs("div", { className: "absolute top-4 left-0 flex max-w-full items-center gap-4 pl-4 text-dc-text-strong", children: [picture, _jsxs("div", { className: "min-w-0", children: [_jsx("h2", { className: "truncate text-[16px]/[20px] font-semibold", children: title }), _jsx("p", { className: "truncate text-[14px]/[18px] text-dc-text", children: status })] })] }), _jsx("div", { className: "relative", children: buttons })] }));
    }
    return (_jsxs("div", { role: "dialog", "aria-label": status, className: cn(BOX_CLASS, 'w-max min-w-[232px] max-w-full text-center', canVideo ? 'min-h-[315px]' : 'min-h-[267px]', className), ...props, children: [picture, _jsx("h2", { className: "mb-0.5 max-w-full text-[20px]/[24px] font-semibold wrap-break-word text-dc-text-strong", children: title }), _jsx("p", { className: "mb-6 text-[16px]/[20px] text-dc-text", children: status }), buttons, canVideo && _jsx(Button, { variant: "secondary", size: "sm", className: "mt-4", onClick: onPreview, children: "Preview my camera" })] }));
}
