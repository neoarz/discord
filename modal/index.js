'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Children, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Badge } from '../badge/index.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { EXPRESSIVE_GRADIENTS } from '../popover/index.js';
const SIZES = {
    sm: 'max-h-[min(720px,100%)] max-w-[400px]',
    md: 'max-h-[min(800px,100%)] max-w-[480px]',
    lg: 'max-h-full max-w-[680px]',
    xl: 'max-h-full max-w-[960px]',
    xxl: 'max-h-full max-w-[1280px] @min-[1080px]/modal:w-[80vw]',
};
/** The window of every modal. Without `actions` it is a form. */
export function Modal({ title, subtitle, subtitleIcon, iconUrl, badge, badgePosition = 'top', dismissable = true, progress, image, centered = Boolean(image), gradient, size, notice, controls, list, actions, footerStart, submitLabel = 'Submit', submitDisabled, loading, className, onClose, onSubmit, children, }) {
    const spacious = centered || Boolean(gradient);
    const padding = spacious ? 'px-8' : 'px-6';
    const animated = image && /\.(?:gif|webp|a?png)(?:[?#]|$)/i.test(image);
    const spacer = dismissable && (gradient ? 'px-[26px]' : 'px-7');
    const hasContent = Children.toArray(children).some(Boolean);
    const width = size ?? (gradient || controls != null || footerStart != null || hasContent || list ? 'md' : 'sm');
    const headerOnly = !hasContent && !controls && !notice && actions === null;
    const step = progress && _jsx("div", { className: cn('w-[120px]', centered && 'mx-auto', image ? 'mb-4' : 'mb-6'), children: progress });
    const badgeElement = badge && _jsx(Badge, { variant: "primary", className: cn(badgePosition === 'end' ? 'shrink-0' : ['mb-2 self-start', centered && 'self-center']), children: badge });
    function submitWithKeyboard(event) {
        if (event.key !== 'Enter' || !(event.metaKey || event.ctrlKey) || loading || submitDisabled)
            return;
        onSubmit?.();
    }
    return (_jsxs("section", { "aria-label": title, onKeyDown: submitWithKeyboard, className: cn('relative flex w-full flex-col rounded-[12px] border border-dc-border-subtle bg-dc-modal-background pt-[var(--dc-modal-inset,0px)] font-dc text-dc-text shadow-dc-high', 'dc-scrollbar [@media(max-height:550px)]:overflow-x-hidden [@media(max-height:550px)]:overflow-y-auto', SIZES[width], headerOnly && 'pb-6', className), children: [_jsxs("header", { className: cn('flex shrink-0 items-start pt-6', padding, spacious && 'pb-2', centered && 'text-center', gradient && [
                    EXPRESSIVE_GRADIENTS[gradient === true ? 'purple' : gradient],
                    'relative isolate before:absolute before:inset-x-[-1.5px] before:top-[calc(-1.5px-var(--dc-modal-inset,0px))] before:bottom-0 before:-z-1 before:rounded-t-[12px]',
                    'before:bg-linear-to-r/oklab before:from-(--start) before:to-(--end) before:mask-[radial-gradient(100%_100%_at_50%_100%,transparent_60%,#000_100%)]',
                ]), children: [iconUrl && _jsx("img", { className: "mt-[5px] mr-3 size-6 shrink-0 rounded-full object-cover", src: iconUrl, alt: "" }), _jsxs("div", { className: cn('flex min-w-0 flex-1 flex-col items-start gap-2', centered && 'items-center'), children: [image && step, image && (_jsx("div", { className: cn('flex justify-center [@media(max-height:430px)]:hidden', animated ? '-mx-3 w-[calc(100%+24px)] pb-1' : ['w-full pt-5 pb-4', spacer]), children: _jsx("div", { className: cn('relative flex aspect-video w-full items-center justify-center [@media(max-height:720px)]:max-h-[15dvh]', animated ? 'max-w-[352px]' : 'max-w-[288px]'), children: _jsx("img", { className: "absolute max-h-full max-w-full", src: image, alt: "" }) }) })), image && badgePosition === 'top' && badgeElement, _jsxs("div", { className: "flex w-full items-start", children: [_jsxs("div", { className: cn('min-w-0 flex-1', centered && !image && spacer), children: [!image && step, _jsxs("div", { className: cn(badgePosition === 'end' && 'flex items-center gap-2', centered && 'justify-center'), children: [_jsx("h1", { className: cn('min-w-0 text-[20px]/[1.2] font-semibold wrap-break-word text-dc-text-strong', (iconUrl || centered) && 'text-[24px]/[1.3333333333333333]'), children: title }), badgePosition === 'end' && badgeElement] })] }), dismissable && (_jsx(Button, { icon: "x-large", variant: gradient ? 'color-mix' : undefined, size: "md", "aria-label": "Close", className: cn(gradient ? 'size-[38px]' : 'box-content size-[38px]', centered || image ? ['absolute right-2', gradient ? 'top-2' : 'top-[calc(8px+var(--dc-modal-inset,0px))]'] : ['-mt-4 ml-3', gradient ? '-mr-6' : '-mr-4']), onClick: onClose }))] }), !image && badgePosition === 'top' && badgeElement, subtitle && (_jsxs("div", { className: cn('flex w-full items-center gap-1 text-[16px]/[1.25] text-dc-text-subtle', centered && 'justify-center'), children: [subtitleIcon && _jsx(Icon, { name: subtitleIcon, size: 18, className: "shrink-0" }), _jsx("div", { className: "min-w-0 wrap-break-word", children: subtitle })] }))] })] }), notice && _jsx("div", { className: cn('shrink-0 pt-6', padding, spacious && 'pb-2'), children: notice }), (hasContent || controls) && _jsx(ModalBody, { padding: padding, controls: controls, list: list, hasFooter: actions !== null, children: children }), actions !== null && (_jsxs("footer", { className: cn('mt-auto flex shrink-0 flex-wrap items-center gap-x-2 gap-y-6 pt-6 pb-6', padding, hasContent && !spacious && 'pt-4', spacious && 'pb-8'), children: [footerStart && _jsx("div", { className: "min-w-0 flex-1 pr-2", children: footerStart }), _jsx("div", { className: cn('flex max-w-full flex-wrap gap-2', footerStart ? 'ml-auto' : 'w-full *:flex-1'), children: actions ?? (_jsxs(_Fragment, { children: [_jsx(Button, { variant: "secondary", size: "md", onClick: onClose, children: "Cancel" }), _jsx(Button, { size: "md", variant: "primary", loading: loading, disabled: submitDisabled, onClick: onSubmit, children: submitLabel })] })) })] }))] }));
}
const FADE_DISTANCE = 12;
function ModalBody({ padding, controls, list = false, hasFooter, children }) {
    const ref = useRef(null);
    const [isScrollable, setIsScrollable] = useState(false);
    const [scrollbarWidth, setScrollbarWidth] = useState(0);
    const [isAtStart, setIsAtStart] = useState(true);
    const [isAtEnd, setIsAtEnd] = useState(true);
    const isLined = list || isScrollable;
    function measure() {
        const scroller = ref.current;
        if (!scroller)
            return;
        setIsScrollable(scroller.scrollHeight > scroller.clientHeight);
        setScrollbarWidth(scroller.offsetWidth - scroller.clientWidth);
        setIsAtStart(scroller.scrollTop <= FADE_DISTANCE);
        setIsAtEnd(scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight <= FADE_DISTANCE);
    }
    useLayoutEffect(() => {
        const scroller = ref.current;
        if (!scroller)
            return;
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(scroller);
        for (const child of scroller.children)
            observer.observe(child);
        return () => observer.disconnect();
    }, []);
    return (_jsxs(_Fragment, { children: [_jsx("div", { className: cn('h-5 shrink-0', isLined && 'h-[25px] border-b border-dc-border-subtle', controls && 'h-6 border-b-0') }), controls && _jsx("div", { className: cn('shrink-0', padding), children: controls }), _jsxs("div", { className: cn('relative flex min-h-px flex-col', list ? 'h-screen min-h-16' : '[@media(max-height:550px)]:shrink-0'), children: [controls && _jsx("div", { className: cn('pointer-events-none absolute top-0 right-4 left-0 z-1 h-10 bg-linear-to-b from-dc-modal-background to-transparent opacity-0 transition-opacity duration-200 ease-out', !isAtStart && 'opacity-100') }), _jsx("div", { ref: ref, onScroll: measure, className: cn('dc-scrollbar overflow-x-hidden overflow-y-auto py-1', !list && '[@media(max-height:550px)]:overflow-visible', padding, controls && 'pt-3', isLined && 'py-3'), style: { paddingRight: scrollbarWidth ? (padding === 'px-8' ? 32 : 24) - scrollbarWidth : undefined }, children: typeof children === 'string' ? _jsx("p", { className: "text-[16px]/[1.25] wrap-break-word text-dc-text-subtle", children: children }) : _jsx("div", { className: "grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6", children: children }) }), !hasFooter && _jsx("div", { className: cn('pointer-events-none absolute right-4 bottom-0 left-0 h-15 rounded-bl-[12px] bg-linear-to-t from-dc-modal-background to-transparent opacity-0 transition-opacity duration-200 ease-out', !isAtEnd && 'opacity-100') })] }), hasFooter ? _jsx("div", { className: cn('h-1 shrink-0', isLined && 'h-[9px] border-t border-dc-border-subtle') }) : _jsx("div", { className: cn('h-5 shrink-0', padding === 'px-8' && 'h-7', isLined && 'h-0') })] }));
}
/** Discord's older window with a band behind the buttons. Creating a server and following a channel still use it. */
export function ModalClassic({ title, subtitle, header, footer, className, bodyClassName, footerClassName, onClose, children }) {
    return (_jsxs("section", { "aria-label": title, className: cn('relative flex max-h-[722px] min-h-[222px] w-full max-w-[444px] flex-col rounded-[12px] border border-dc-border-normal bg-dc-modal-background font-dc text-dc-text shadow-dc-medium', className), children: [header ?? (_jsxs("header", { className: "relative shrink-0 px-4 pt-6 text-center", children: [_jsx("h1", { className: "text-[24px]/[1.3333333333333333] font-bold text-dc-text-strong", children: title }), subtitle && _jsx("div", { className: "mt-2 text-[16px]/[1.25] whitespace-pre-line", children: subtitle }), _jsx(ModalClassicClose, { onClick: onClose })] })), _jsx("div", { className: cn('dc-scrollbar-thin relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-6 pt-2', bodyClassName), children: children }), footer && _jsx("footer", { className: cn('flex shrink-0 rounded-b-[11px] bg-dc-modal-footer-background px-6 py-4', footerClassName), children: footer })] }));
}
export function ModalClassicClose({ onClick }) {
    return (_jsx("button", { type: "button", "aria-label": "Close", className: "dc-focus-ring absolute top-3 right-3 cursor-pointer rounded-[3px] p-1 text-dc-icon-strong opacity-50 transition-opacity duration-200 hover:text-dc-interactive-text-hover hover:opacity-100", onClick: onClick, children: _jsx(Icon, { name: "x-small", size: 24 }) }));
}
