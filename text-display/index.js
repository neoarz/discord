'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Markdown } from '../markdown/index.js';
const TEXT_CLASS = 'font-(--dc-weight-body) [--dc-first-heading:0px] [&_blockquote]:max-w-full [&_pre]:max-w-full in-data-discord-container:text-[14px]/[19.25px] in-data-discord-container:[--dc-small:12px]';
export function TextDisplay({ children, className }) {
    return _jsx(Markdown, { className: cn(TEXT_CLASS, className), children: children });
}
export function TextDisplayUnsupported({ className }) {
    return _jsx("div", { className: cn('rounded-[12px] border border-dc-status-warning p-4 text-[14px]/[18px] font-medium text-dc-text-subtle', className), children: "Please update Discord to view this message" });
}
