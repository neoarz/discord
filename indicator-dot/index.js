'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../utils.js';
const VARIANTS = {
    primary: 'bg-dc-badge-primary-background',
    notification: 'bg-dc-badge-notification-background',
    neutral: 'bg-dc-icon-strong',
    active: 'bg-dc-status-positive',
};
const SIZES = { xs: 'size-1', sm: 'size-1.5', md: 'size-2', lg: 'size-2.5' };
/** Give it an `aria-label` when nothing beside it says the same. */
export function IndicatorDot({ variant = 'primary', size = 'md', cutout, className, ...props }) {
    const isNamed = props['aria-label'] !== undefined;
    return _jsx("span", { role: isNamed ? 'img' : undefined, "aria-hidden": !isNamed, className: cn('inline-block shrink-0 rounded-full', VARIANTS[variant], SIZES[size], cutout && 'shadow-[0_0_0_2px_var(--dc-background-base-lower)]', className), ...props });
}
