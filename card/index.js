'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../utils.js';
const VARIANTS = {
    primary: 'bg-dc-card-background text-dc-text',
    success: 'bg-dc-background-feedback-mod-positive text-dc-text-feedback-positive',
    warning: 'bg-dc-background-feedback-mod-warning text-dc-text-feedback-warning',
    danger: 'bg-dc-background-feedback-mod-critical text-dc-text-feedback-critical',
    brand: 'bg-dc-background-brand text-dc-text-overlay-dark',
    outline: 'text-dc-text',
};
export function Card({ variant = 'primary', className, ...props }) {
    const isColored = variant !== 'primary' && variant !== 'outline';
    return _jsx("div", { className: cn('relative rounded-[8px] font-dc [&_a:hover]:underline', isColored ? '[&_a]:font-bold [&_a]:text-white' : '[&_a]:text-dc-text-link', VARIANTS[variant], className), ...props });
}
