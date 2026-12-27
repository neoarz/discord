'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { FileIcon } from '../file-icon/index.js';
import { Icon } from '../icon/index.js';
import { Popout, POPOUT_CLASS } from '../popout/index.js';
import { ProgressBar } from '../progress-bar/index.js';
import { Spinner } from '../spinner/index.js';
import { Tooltip } from '../tooltip/index.js';
import imageErrorImage from '../assets/image-error.js';
export { AttachmentText } from './attachment-text.js';
const ACTIONS = {
    edit: { icon: 'pencil', label: 'Modify Attachment', className: '' },
    delete: { icon: 'trash', label: 'Delete', className: 'dc-hover:bg-dc-control-critical-primary-background dc-hover:text-dc-control-critical-primary-text active:bg-dc-control-critical-primary-background-active active:text-white' },
    download: { icon: 'download', label: 'Download', className: '' },
};
export function AttachmentActions({ actions = ['download'], className, onAction, visual }) {
    const ref = useRef(null);
    const [limit, setLimit] = useState(0);
    useLayoutEffect(() => {
        const parent = ref.current?.parentElement;
        if (!parent)
            return;
        const observer = new ResizeObserver(() => {
            const { width, height } = parent.getBoundingClientRect();
            setLimit(visual && height < 40 ? 0 : Math.max(0, Math.floor((width - 8) / 32)));
        });
        observer.observe(parent);
        return () => observer.disconnect();
    }, [visual]);
    return (_jsx("div", { ref: ref, className: cn('absolute z-2 flex overflow-hidden rounded-[5px] bg-dc-background-base-low opacity-0 empty:hidden focus-within:opacity-100', visual ? 'top-1 right-1' : '-top-[9px] -right-[9px] outline outline-dc-background-base-lower', className), children: actions.slice(Math.max(0, actions.length - limit)).map((action) => (_jsx(Tooltip, { label: ACTIONS[action].label, children: _jsx("button", { type: "button", "aria-label": action === 'delete' ? 'Remove Message Attachment' : ACTIONS[action].label, className: cn('dc-focus-ring cursor-pointer p-1.5 text-dc-interactive-text dc-hover:bg-dc-interactive-background-hover dc-hover:text-dc-interactive-text-hover active:bg-dc-interactive-background-active active:text-dc-interactive-text-active', ACTIONS[action].className), onClick: () => onAction?.(action), children: _jsx(Icon, { name: ACTIONS[action].icon, size: 20 }) }) }, action))) }));
}
export function Attachment({ name, fileSize, progress, preparing, failed, actions, onAction, onOpen, onCancel, hovered, flush, className }) {
    const isUpload = progress !== undefined || preparing !== undefined || failed;
    return (_jsxs("div", { "data-discord-nonvisual": true, "data-discord-hovered": hovered || undefined, className: cn('group/attachment relative flex w-[432px] max-w-full items-center gap-2 rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-4 shadow-dc-low', !flush && 'mt-2 [[data-discord-app-components]>[data-discord-nonvisual]+&]:mt-1', className), children: [_jsx(FileIcon, { name: name, showType: true }), isUpload ? _jsx(Upload, { name: name, fileSize: fileSize, progress: progress, preparing: preparing, failed: failed, onCancel: onCancel }) : _jsx(File, { name: name, fileSize: fileSize, onOpen: onOpen }), !isUpload && _jsx(AttachmentActions, { actions: actions, className: "group-dc-hover/attachment:opacity-100", onAction: onAction })] }));
}
function File({ name, fileSize, onOpen }) {
    return (_jsxs("div", { className: "flex-1 truncate", children: [_jsx("button", { type: "button", className: "dc-focus-ring block max-w-full cursor-pointer truncate rounded-[4px] text-left text-[16px]/[1.25] font-(--dc-weight-body) text-dc-text-link hover:underline", onClick: onOpen, children: name }), _jsx("div", { className: "text-[12px]/[16px] text-dc-text-muted", children: fileSize })] }));
}
function Upload({ name, fileSize, progress = 0, preparing, failed, onCancel }) {
    const isProcessing = preparing !== undefined || progress >= 100;
    const processing = preparing && preparing.total > 1 ? `Processing (${preparing.done}/${preparing.total})...` : 'Processing...';
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex-1 truncate", children: [_jsxs("div", { className: "flex items-end", children: [_jsx("div", { className: "truncate font-(--dc-weight-body) text-dc-interactive-text-active", children: name }), !isProcessing && progress > 0 && _jsxs("div", { className: "ml-1 shrink-0 text-dc-text-muted", children: ["\u2014 ", fileSize] })] }), _jsx("div", { className: "mr-2 flex h-4 items-center text-[12px]/[16px] text-dc-text-muted", children: failed ? 'Upload Failed' : isProcessing ? processing : _jsx(ProgressBar, { label: name, value: progress, size: "lg" }) })] }), !isProcessing && (_jsx("button", { type: "button", "aria-label": failed ? 'Delete' : 'Cancel', className: "dc-focus-ring -ml-1 cursor-pointer rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover", onClick: onCancel, children: _jsx(Icon, { name: "x-small", size: 24 }) }))] }));
}
export function AttachmentImageError({ width = 400, height = width * 9 / 16, alt = 'Image', className }) {
    return (_jsxs("div", { className: cn('flex max-w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-[8px] bg-black/4 py-2', className), style: { width: Math.min(width, 550, 350 * width / height), aspectRatio: width / height }, children: [_jsx("div", { className: "min-h-0", children: _jsx("img", { className: "max-h-full max-w-40 object-contain", src: imageErrorImage, alt: alt }) }), _jsx("span", { className: "shrink-0 text-[14px]/[18px] font-medium text-dc-text-subtle", children: "Image failed to load." })] }));
}
export function AttachmentLoading() {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 2000);
        return () => clearTimeout(timer);
    }, []);
    return (_jsx("span", { "aria-hidden": !visible, className: cn('pointer-events-none absolute end-1 top-1 flex size-6 overflow-hidden rounded-full bg-black/48 p-[3px] motion-safe:transition-opacity motion-safe:duration-800', !visible && 'opacity-0'), children: _jsx(Spinner, { type: "spinning-circle-simple", className: "size-full opacity-75 *:size-full [&_circle]:stroke-white" }) }));
}
export function AttachmentImage({ src, width = 400, height, alt, showAlt, actions = [], onAction, onOpen, hovered }) {
    const [failedSrc, setFailedSrc] = useState();
    const [loaded, setLoaded] = useState();
    const natural = loaded?.src === src ? loaded : undefined;
    if (failedSrc === src)
        return _jsx(AttachmentImageError, { width: width, height: height, alt: alt });
    const limit = Math.min(550, width);
    // Without a width of its own, a box around a large picture gets as wide as the file.
    const fitted = natural ? Math.min(limit, natural.width, 350 * natural.width / natural.height) : height ? Math.min(limit, 350 * width / height) : undefined;
    function measure({ naturalWidth, naturalHeight }) {
        if (naturalWidth > 0 && (natural?.width !== naturalWidth || natural.height !== naturalHeight))
            setLoaded({ src, width: naturalWidth, height: naturalHeight });
    }
    return (_jsxs("div", { "data-discord-hovered": hovered || undefined, className: cn('group/image relative w-fit rounded-[8px]', !natural && 'bg-black/4'), style: { width: fitted, aspectRatio: !natural && height ? width / height : undefined, maxWidth: `min(100%, ${limit}px)` }, children: [_jsx("img", { ref: (image) => { if (image?.complete)
                    measure(image); }, onLoad: ({ currentTarget }) => measure(currentTarget), className: "block max-h-[350px] max-w-full cursor-zoom-in rounded-[8px]", src: src, alt: alt ?? 'Image', onError: () => setFailedSrc(src) }), onOpen && _jsx("button", { type: "button", "aria-label": alt || 'Image', className: "dc-focus-ring absolute inset-0 cursor-zoom-in rounded-[8px]", onClick: onOpen }), !natural && _jsx(AttachmentLoading, {}, src), actions.length > 0 && _jsx(AttachmentActions, { visual: true, actions: actions, className: "group-dc-hover/image:opacity-100", onAction: onAction }), showAlt && alt && _jsx(AttachmentAltButton, { children: alt })] }));
}
export function AttachmentAltButton({ children, size = 'md', className }) {
    return (_jsx(Popout, { content: _jsx(AltText, { children: children }), children: _jsx("button", { type: "button", "aria-label": "Image Description (Alt Text)", className: cn('dc-focus-ring absolute start-[4.5px] bottom-1 z-1 cursor-pointer rounded-[4px] bg-black/60 font-semibold text-white transition-[background-color] duration-200 ease-in-out hover:bg-black/80 focus:bg-black active:bg-dc-background-mod-normal in-inert:hidden', size === 'sm' ? 'px-1 text-[12px]/[18px]' : 'px-2 py-[7px] text-[14px]/[18px]', className), children: "ALT" }) }));
}
function AltText({ children }) {
    return (_jsxs("div", { role: "dialog", "aria-label": "Image Description (Alt Text)", className: cn(POPOUT_CLASS, 'flex max-w-[360px] flex-col px-3 py-[13.5px]'), children: [_jsx("span", { className: "mb-[9.5px] text-[14px]/[16px] font-medium", children: "Image Description (Alt Text)" }), _jsx("span", { className: "text-[16px]/[20px] break-words", children: children })] }));
}
