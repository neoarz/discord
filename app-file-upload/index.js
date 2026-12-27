'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState } from 'react';
import { cn } from '../utils.js';
import { FileIcon } from '../file-icon/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const TYPE_ENDINGS = {
    image: ['png', 'gif', 'jpg', 'jpeg', 'jfif', 'webp', 'avif'],
    video: ['mp4', 'mov', 'qt', 'webm'],
    audio: ['mp3', 'm4a', 'wav', 'ogg', 'opus', 'flac'],
};
const BODY_CLASS = 'flex flex-col items-center justify-center gap-2 text-center text-[16px]/[20px]';
export function AppFileUpload({ files = [], minFiles = 1, maxFiles = 1, fileTypes = [], maxSize = '10 MB', selected, 'aria-invalid': isInvalid, 'aria-labelledby': labelId, className, onSelect, onReject, onRemove }) {
    const inputRef = useRef(null);
    const [isDraggedOver, setIsDraggedOver] = useState(false);
    const isDropping = selected || isDraggedOver;
    const endings = fileTypes.flatMap((type) => TYPE_ENDINGS[type]?.map((ending) => `.${ending}`) ?? type);
    function add(added) {
        if (added.length === 0)
            return;
        if (files.length + added.length > maxFiles)
            onReject?.('count');
        else if (endings.length > 0 && !added.every(({ name }) => endings.some((ending) => name.toLowerCase().endsWith(ending))))
            onReject?.('type');
        else
            onSelect?.(added);
    }
    function handleDragOver(event) {
        event.preventDefault();
        if (event.dataTransfer.types.includes('Files'))
            setIsDraggedOver(true);
    }
    if (maxFiles === 1 && files[0])
        return _jsx("div", { role: "group", "aria-labelledby": labelId, className: className, children: _jsx(AppFileUploadRow, { file: files[0], large: true, onRemove: () => onRemove?.(0) }) });
    return (_jsxs("div", { role: "group", "aria-labelledby": labelId, className: cn('rounded-[8px] border border-dc-input-border bg-dc-input-background font-dc text-dc-text-muted transition-colors duration-100 ease-in-out', isDropping && 'bg-dc-background-surface-highest', isInvalid && 'border-dc-border-feedback-critical', className), onDragOver: handleDragOver, onDragLeave: ({ currentTarget, relatedTarget }) => !(relatedTarget instanceof Node && currentTarget.contains(relatedTarget)) && setIsDraggedOver(false), onDrop: (event) => {
            event.preventDefault();
            setIsDraggedOver(false);
            add([...event.dataTransfer.files]);
        }, children: [_jsxs("div", { className: "relative mx-3 my-6", children: [files.length >= maxFiles ? (_jsxs("div", { className: BODY_CLASS, children: [_jsx(Icon, { name: "circle-check", size: 20, className: "text-dc-icon-strong" }), _jsx("span", { className: "text-dc-text-strong", children: "File upload limit reached" }), _jsx("span", { className: "text-[12px]/[16px]", children: "Remove some files to upload new ones." })] })) : (_jsxs("div", { className: cn(BODY_CLASS, isDropping && 'invisible'), children: [_jsx(Icon, { name: "file-up", size: 20, className: "text-dc-icon-strong" }), _jsxs("span", { children: ["Drop ", maxFiles === 1 ? 'file' : 'files', " here or ", _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: () => inputRef.current?.click(), children: "browse" })] }), _jsx("span", { className: "text-[12px]/[16px]", children: hint(minFiles, maxFiles, fileTypes, maxSize) })] })), isDropping && files.length < maxFiles && (_jsxs("div", { className: cn(BODY_CLASS, 'absolute inset-0'), children: [_jsx(Icon, { name: "file-up", size: 20, className: "text-dc-icon-strong" }), _jsx("span", { className: "text-dc-text-strong", children: "Drop here to upload" })] }))] }), files.length > 0 && _jsx("div", { className: "m-3 grid grid-cols-2 gap-2", children: files.map((file, index) => _jsx(AppFileUploadRow, { file: file, onRemove: () => onRemove?.(index) }, `${index}:${file.name}`)) }), _jsx("input", { ref: inputRef, type: "file", hidden: true, multiple: maxFiles > 1, accept: endings.join(','), onChange: ({ currentTarget }) => {
                    add([...(currentTarget.files ?? [])]);
                    currentTarget.value = '';
                } })] }));
}
function hint(min, max, types, maxSize) {
    // Discord writes its own words first and endings last.
    const names = [...['image', 'video', 'audio'].filter((type) => types.includes(type)), ...types.filter((type) => type.startsWith('.')).toSorted()];
    const kind = names.length > 0 ? `${new Intl.ListFormat('en-US', { type: 'disjunction' }).format(names)} ` : '';
    if (min > 1)
        return `Upload ${min === max ? min : `${min}–${max}`} ${kind}files under ${maxSize}.`;
    if (max > 1)
        return `Upload up to ${max} ${kind}files under ${maxSize}.`;
    return `Upload ${kind ? `1 ${kind}` : 'a '}file under ${maxSize}.`;
}
function AppFileUploadRow({ file: { name, src, contentType }, large, onRemove }) {
    const size = large ? 'size-12' : 'size-8';
    return (_jsxs("div", { className: cn('group/file relative flex min-w-0 items-center gap-3 rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher p-2 font-dc text-dc-text', large && 'bg-dc-background-surface-highest'), children: [src ? _jsx("img", { className: cn('shrink-0 rounded-[4px] object-cover', size), src: src, alt: "" }) : _jsx("span", { className: cn('flex shrink-0 justify-center [&>svg]:h-full [&>svg]:w-auto', size), children: _jsx(FileIcon, { name: name, contentType: contentType }) }), _jsx("span", { className: cn('line-clamp-2 min-w-0 font-medium wrap-anywhere', large ? 'text-[16px]/[20px]' : 'text-[12px]/[16px]'), children: name }), _jsx("span", { className: "absolute -top-1.5 -right-1.5 flex overflow-hidden rounded-[8px] bg-dc-background-surface-high opacity-0 shadow-[var(--dc-shadow-border),var(--dc-shadow-low)] motion-safe:hover:shadow-[var(--dc-shadow-border),var(--dc-shadow-medium)] outline outline-dc-border-subtle transition-opacity duration-100 ease-in-out group-focus-within/file:opacity-100 group-hover/file:opacity-100", children: _jsx(Tooltip, { label: "Remove", children: _jsx("button", { type: "button", "aria-label": `Remove ${name}`, className: "cursor-pointer p-1.5 text-dc-control-critical-secondary-text outline-none hover:bg-dc-interactive-background-hover focus-visible:bg-dc-interactive-background-hover active:bg-dc-interactive-background-active active:pt-[7px] active:pb-[5px]", onClick: onRemove, children: _jsx(Icon, { name: "trash", size: 16, className: "block" }) }) }) })] }));
}
