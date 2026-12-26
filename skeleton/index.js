'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../utils.js';
const TYPES = { box: 'rounded-[16px]', circle: 'rounded-full', line: 'h-4 rounded-full' };
/** A gray shape where content will appear. Size it with `className`. */
export function Skeleton({ type = 'box', className, ...props }) {
    return _jsx("span", { "aria-hidden": true, className: cn('block bg-dc-background-base-lowest opacity-84 motion-safe:animate-[dc-skeleton_2s_ease-in-out_infinite_alternate]', TYPES[type], className), ...props });
}
export function SkeletonText({ className, ...props }) {
    return (_jsx("span", { className: cn('bg-[linear-gradient(90deg,var(--dc-text-subtle)_40%,var(--dc-text)_50%,var(--dc-text-subtle)_60%)] bg-size-[400%_100%] bg-clip-text bg-position-[100%_0] bg-no-repeat text-transparent motion-safe:animate-[dc-text-shimmer_2s_linear_infinite]', className), ...props }));
}
