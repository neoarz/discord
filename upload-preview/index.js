'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { ClipHeader } from '../clip/index.js';
import { FileIcon } from '../file-icon/index.js';
import { MessageAction, MessageActions } from '../message-actions/index.js';
import fileUploadImage from '../assets/file-upload.js';
const VIDEO_NAME = /\.(?:mp4|webm|mov)$/i;
/** The row above the text. Pass it to `attachments` of a ChatBox. */
export function UploadPreviewList({ className, ...props }) {
    return _jsx("ul", { className: cn('dc-scrollbar isolate flex gap-6 overflow-x-auto px-2.5 pt-5 pb-2.5', className), ...props });
}
export function UploadPreview({ name, src, alt, spoiler = false, processing, size = 'md', clip, optionName, className, onSpoilerChange, onEdit, onRemove, ...props }) {
    const [brokenVideo, setBrokenVideo] = useState();
    const isVideo = VIDEO_NAME.test(name);
    const isSmall = size === 'sm';
    const mediaClass = cn(isSmall ? 'size-full rounded-[12px] object-cover' : 'max-w-full rounded-[8px] object-contain', spoiler && (isSmall ? 'blur-[16px]' : 'blur-[44px]'));
    const noun = clip ? 'Clip' : 'Attachment';
    return (_jsx("li", { className: cn('group/upload relative flex shrink-0 flex-col rounded-[8px] border border-dc-border-normal bg-dc-background-surface-high shadow-dc-low', isSmall ? 'size-[78px]' : 'size-[218px] p-2', className), ...props, children: _jsxs("div", { className: "relative flex h-full flex-col", children: [processing ? (_jsx("span", { className: "text-[14px]/[18px]", children: "Processing..." })) : src && src !== brokenVideo ? (_jsxs("div", { className: cn('group/media relative mt-auto flex min-h-0 justify-center overflow-hidden rounded-[8px]', isSmall && 'h-full'), children: [isVideo ? _jsx("video", { className: mediaClass, src: src, muted: true, preload: "metadata", "aria-hidden": true, onError: () => setBrokenVideo(src) }) : _jsx("img", { className: mediaClass, src: src, alt: alt ?? '' }), clip && _jsx("div", { inert: true, className: "absolute top-0 left-0 w-[200%] origin-top-left scale-50", children: _jsx(ClipHeader, { ...clip, className: "rounded-[12px]" }) }), spoiler && _jsx(SpoilerLabel, { className: cn(isSmall && 'scale-60') }), alt && _jsx(UploadPreviewTag, { children: "Alt" })] })) : (_jsxs("div", { className: cn('relative flex shrink-0 items-center justify-center', isSmall ? 'h-full' : 'h-36'), children: [_jsx("span", { className: cn(isSmall && 'scale-80'), children: _jsx(FileIcon, { name: name, contentType: isVideo ? 'video/mp4' : undefined, size: "lg" }) }), spoiler && _jsx(UploadPreviewTag, { children: "Spoiler" })] })), !isSmall && _jsx("div", { className: "mt-auto", children: _jsxs("div", { className: cn('mt-2 truncate', optionName ? 'text-[16px]/[20px]' : 'text-[14px]/[18px]'), children: [optionName && `${optionName}: `, _jsx("span", { className: cn(optionName && 'text-dc-text-brand'), children: clip ? clip.title || 'Untitled' : name })] }) }), _jsxs(MessageActions, { "aria-label": "Upload Attachment Utilities", className: cn('absolute top-0 right-0 z-5 translate-x-1/4 -translate-y-1/4', isSmall && 'h-6 opacity-0 group-focus-within/upload:opacity-100 group-hover/upload:opacity-100 [&_button]:h-6 [&_button]:min-w-[18px] [&_button]:p-1 [&_svg]:size-4'), children: [!optionName && _jsx(MessageAction, { icon: spoiler ? 'eye-slash' : 'eye', label: `Spoiler ${noun}`, onClick: () => onSpoilerChange?.(!spoiler) }), !optionName && _jsx(MessageAction, { icon: "pencil", label: clip ? 'Edit Clip' : 'Modify Attachment', onClick: onEdit }), _jsx(MessageAction, { icon: "trash", label: `Remove ${noun}`, variant: "danger", onClick: onRemove })] })] }) }));
}
function UploadPreviewTag({ children }) {
    return _jsx("span", { className: "absolute bottom-1.5 left-[3px] rounded-[3px] bg-dc-text p-[3px] text-[10px]/[12px] font-semibold text-black uppercase mix-blend-screen dc-light:text-white dc-light:mix-blend-multiply", children: children });
}
function SpoilerLabel({ className }) {
    return _jsx("span", { className: cn('absolute top-1/2 left-1/2 -translate-1/2 rounded-full bg-black/60 px-3 py-2 text-[15px]/[20px] font-semibold tracking-[0.5px] text-dc-primary-200 uppercase group-hover/media:bg-black/88 group-hover/media:text-white', className), children: "Spoiler" });
}
export function UploadPreviewDrop({ optionName, fileTypes, selected, className, onBrowse, ...props }) {
    return (_jsxs("li", { className: cn('relative size-[220px] shrink-0 rounded-[8px] border-2 border-dashed bg-dc-background-surface-high p-2 shadow-dc-low', selected ? 'border-dc-text-link' : 'border-dc-text', className), ...props, children: [_jsx("span", { className: cn('absolute right-2 rounded-[4px] bg-dc-background-base-lowest px-1.5 py-0.5 text-[16px]/[20px]', selected && 'text-dc-text-link'), children: optionName }), _jsx("button", { type: "button", className: "dc-focus-ring flex size-full cursor-pointer items-center justify-center rounded-[8px]", onClick: onBrowse, children: _jsxs("span", { className: "flex w-4/5 flex-col items-center text-center text-[14px]/[18px]", children: [_jsx("img", { className: "h-[100px]", src: fileUploadImage, alt: "" }), "Drag and drop or click to upload ", fileTypes ?? '', " file"] }) })] }));
}
