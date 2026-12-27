'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Attachment } from '../attachment/index.js';
import { Spoiler } from '../spoiler/index.js';
/** A hidden file is an empty box, unlike a picture, which is blurred. */
export function ComponentFile({ name = 'unknown', fileSize = '0 bytes', spoiler, onOpen, onDownload, className }) {
    const file = _jsx(Attachment, { flush: true, name: name, fileSize: fileSize, onOpen: onOpen, onAction: onDownload, className: spoiler ? undefined : cn('dc-app-component', className) });
    return spoiler ? _jsx(Spoiler, { className: cn('dc-app-component *:inert:opacity-0', className), children: file }) : file;
}
