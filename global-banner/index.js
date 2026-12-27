'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
const MOTION = 'ease-[linear(0,0.041_5%,0.198_13%,0.543_29%,0.715_40%,0.845_53%,0.933_70%,1)] motion-reduce:duration-[1ms]';
const STATUS_LABELS = { info: 'Info', warning: 'Warning', danger: 'Error' };
const VARIANTS = {
    info: { icon: 'circle-information', boxClass: 'bg-dc-background-feedback-info text-dc-text-overlay-light' },
    warning: { icon: 'warning', boxClass: 'bg-dc-background-feedback-warning text-dc-text-overlay-dark' },
    danger: { icon: 'circle-error', boxClass: 'bg-dc-background-feedback-critical text-dc-text-overlay-light' },
    success: { icon: 'voice-normal', boxClass: 'bg-dc-control-connected-background text-dc-text-overlay-light' },
    promotion: { icon: undefined, boxClass: 'bg-[linear-gradient(#0003,#0003),linear-gradient(to_right,var(--dc-brand-gradient-blurple),var(--dc-brand-gradient-blurple-dark))] text-dc-text-overlay-light' },
    nitro: { icon: undefined, boxClass: 'bg-[linear-gradient(to_right,var(--dc-global-banner-nitro-start),var(--dc-global-banner-nitro-middle)_var(--dc-nitro-middle,50%),var(--dc-global-banner-nitro-end))] dc-light:[--dc-nitro-middle:51.9%] text-dc-global-banner-nitro-text' },
};
export function GlobalBanner({ variant = 'info', title, link, countdown, icon, image, actions, onClose, className, children, ...props }) {
    const [closing, setClosing] = useState(false);
    const exitStarted = useRef(false);
    const dismissed = useRef(false);
    const close = useRef(onClose);
    const prefixId = useId();
    const messageId = useId();
    const message = useRef(null);
    const announcement = useRef(null);
    const severity = variant === 'info' || variant === 'warning' || variant === 'danger' ? STATUS_LABELS[variant] : undefined;
    const motion = cn(MOTION, closing ? 'duration-400' : 'duration-600');
    const look = VARIANTS[variant];
    const shownIcon = icon ?? look.icon;
    const isOffer = variant === 'promotion' || variant === 'nitro';
    function finishDismissal() {
        if (dismissed.current)
            return;
        dismissed.current = true;
        close.current?.();
    }
    function isExit(event) {
        return closing && event.target === event.currentTarget && event.propertyName === 'grid-template-rows';
    }
    useEffect(() => {
        close.current = onClose;
    }, [onClose]);
    useEffect(() => {
        if (!closing)
            return;
        const fallback = setTimeout(finishDismissal, 600);
        return () => clearTimeout(fallback);
    }, [closing]);
    useEffect(() => {
        if (announcement.current)
            announcement.current.textContent = [severity, title, message.current?.textContent].filter(Boolean).join(', ');
    }, [severity, title]);
    return (_jsx("div", { className: cn('@container grid w-full overflow-clip transition-[grid-template-rows]', motion, closing ? 'pointer-events-none grid-rows-[0fr] rounded-ss-[12px]' : 'grid-rows-[1fr] starting:grid-rows-[0fr]'), onTransitionRun: (event) => {
            if (isExit(event))
                exitStarted.current = true;
        }, onTransitionEnd: (event) => {
            if (isExit(event))
                finishDismissal();
        }, onTransitionCancel: (event) => {
            if (isExit(event) && exitStarted.current)
                finishDismissal();
        }, children: _jsx("div", { className: "min-h-0", children: _jsxs("div", { "data-discord-theme": variant === 'nitro' ? undefined : 'dark', className: cn('relative flex min-h-12 w-full items-start justify-center overflow-clip rounded-ss-[12px] border-t border-l border-dc-border-subtle bg-origin-border px-12 pt-[7px] pb-2 font-dc text-[14px]/[18px]', look.boxClass, 'transition-[translate]', motion, closing ? '-translate-y-full' : 'translate-y-0 starting:-translate-y-full', className), ...props, children: [_jsxs("div", { className: "flex @max-[600px]:flex-wrap items-start justify-center gap-x-4 gap-y-1", children: [_jsxs("div", { className: "flex min-w-0 items-start gap-2", children: [isOffer && countdown && (_jsxs("span", { role: "timer", "aria-label": countdown, className: "mt-1 mr-1 flex h-6 shrink-0 items-center gap-1 rounded-full bg-dc-control-overlay-secondary-background pr-2 pl-1 font-semibold text-dc-control-overlay-secondary-text tabular-nums", children: [_jsx(Icon, { name: "timer", size: 16, className: "text-dc-control-overlay-secondary-icon" }), _jsx("span", { className: "flex items-center gap-0.5", children: countdown.split(':').map((value, index) => (_jsxs("span", { className: "flex items-center gap-0.5", children: [index > 0 && _jsx("span", { className: "flex h-[0.5em] w-[0.15em] flex-col justify-between before:aspect-square before:rounded-full before:bg-dc-control-overlay-secondary-icon after:aspect-square after:rounded-full after:bg-dc-control-overlay-secondary-icon" }), value] }, index))) })] })), image && _jsx("span", { className: "flex h-8 max-w-24 shrink-0 items-center", children: _jsx("img", { className: "max-h-8 max-w-full object-contain", src: image, alt: "" }) }), !image && shownIcon && _jsx("span", { className: "flex h-8 shrink-0 items-center", children: _jsx(Icon, { name: shownIcon, size: isOffer ? 24 : 18 }) }), _jsxs("div", { className: "min-w-0 py-[7px] text-center text-pretty select-text [&_a]:underline", children: [_jsx("span", { ref: announcement, className: "sr-only", "aria-live": variant === 'danger' ? 'assertive' : 'polite' }), severity && _jsxs("span", { className: "sr-only", id: prefixId, children: [severity, ": "] }), _jsxs("span", { id: messageId, children: [title && _jsx("strong", { className: "mr-2 font-semibold", children: title }), _jsx("span", { ref: message, children: children })] }), link && _jsx("span", { className: "ml-2", children: link })] })] }), actions && _jsx("div", { className: "flex h-8 shrink-0 items-center gap-2", children: actions })] }), onClose && (_jsx("button", { type: "button", "aria-label": "Dismiss", "aria-describedby": severity ? `${prefixId} ${messageId}` : messageId, className: cn("dc-focus-ring absolute top-2 right-2 flex size-[30px] cursor-pointer items-center justify-center rounded-[8px] text-dc-icon-strong before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:mix-blend-plus-lighter before:transition-colors before:duration-50 before:ease-in before:content-[''] hover:before:border-dc-border-subtle hover:before:bg-dc-control-icon-only-background-hover hover:before:duration-150 hover:before:ease-out active:before:bg-dc-control-icon-only-background-active", variant === 'warning' && 'text-dc-text-overlay-dark', 'dc-light:before:mix-blend-difference'), onClick: () => setClosing(true), children: _jsx(Icon, { name: "x-large", size: 16 }) }))] }) }) }));
}
