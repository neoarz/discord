'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Badge } from '../badge/index.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
import { WishlistButton } from '../wishlist-button/index.js';
const STATES = {
    owned: 'Acquired',
    'bundle-owned': 'Bundle unavailable',
    unavailable: 'Not Available',
    free: 'Free',
    nitro: 'Included with Nitro',
};
export function ProductCardPrice({ price, fullPrice, discount, nitro, orbPrice, insufficientOrbs, stacked, state, className }) {
    const showDiscount = !fullPrice && discount !== undefined && discount >= 5;
    if (state)
        return _jsx("span", { className: cn('truncate font-dc text-[16px]/[20px]', state === 'free' || state === 'nitro' ? 'font-semibold text-dc-text-strong' : 'font-medium text-dc-text-muted', className), children: STATES[state] });
    return (_jsxs("span", { className: cn('inline-flex min-w-0 items-center gap-2 font-dc text-[16px]/[20px] font-semibold whitespace-nowrap text-dc-text-strong', stacked && fullPrice && 'flex flex-col items-start gap-0', insufficientOrbs && 'text-dc-text-muted', className), children: [fullPrice && _jsx("s", { className: "max-w-full truncate font-medium text-dc-text-muted", children: fullPrice }), _jsxs("span", { className: "inline-flex max-w-full min-w-0 items-center gap-1", children: [orbPrice !== undefined ? _jsx(Icon, { name: "orbs", size: 18 }) : (nitro || showDiscount) && _jsx(Icon, { name: "nitro-wheel", size: 18 }), _jsxs("span", { className: "truncate", children: [orbPrice ?? price, showDiscount && _jsxs("span", { className: "text-dc-text-feedback-positive", children: [" (-", discount, "%)"] })] })] })] }));
}
const SELECTED_VARIANT = {
    expanded: 'shadow-[inset_0_0_0_2px_var(--dc-background-base-low),0_0_0_1px_var(--dc-button-outline-primary-text),0_0_0_2px_var(--dc-background-base-low)]',
    collapsed: 'size-5 shadow-[inset_0_0_0_1px_var(--dc-button-outline-primary-text),inset_0_0_0_3px_var(--dc-background-base-low),0_0_0_2px_var(--dc-background-base-low)] group-dc-hover/product:shadow-[inset_0_0_0_2px_var(--dc-background-base-low),0_0_0_1px_var(--dc-button-outline-primary-text),0_0_0_2px_var(--dc-background-base-low)]',
};
const HOVERED_VARIANT = 'hover:shadow-[inset_0_0_0_2px_var(--dc-background-base-low),0_0_0_1px_var(--dc-button-outline-primary-text),0_0_0_2px_var(--dc-background-base-low)] focus-visible:shadow-[inset_0_0_0_2px_var(--dc-background-base-low),0_0_0_1px_var(--dc-button-outline-primary-text),0_0_0_2px_var(--dc-background-base-low)]';
export function ProductCardVariants({ variants, selected, collapsed = false, maxVisible = variants.length, onSelect, onPreview, onMore }) {
    const [picked, setPicked] = useState(variants[0]?.label);
    const hasMore = variants.length > maxVisible;
    const shown = hasMore ? variants.slice(0, maxVisible - 1) : variants;
    const current = selected ?? (variants.some(({ label }) => label === picked) ? picked : variants[0]?.label);
    const at = variants.findIndex(({ label }) => label === current);
    const overflowSelected = at >= shown.length;
    const selectedClass = collapsed ? SELECTED_VARIANT.collapsed : SELECTED_VARIANT.expanded;
    function select(label) {
        setPicked(label);
        onSelect?.(label);
    }
    const grow = 'transition-[width,height] duration-250 ease-[ease]';
    const dot = cn('dc-focus-ring relative flex shrink-0 cursor-pointer items-center justify-center rounded-full shadow-[0_0_0_2px_var(--dc-background-base-low)] transition-all duration-250 ease-[ease]', collapsed ? 'size-4 group-dc-hover/product:size-5' : 'size-5');
    const overlap = collapsed && '-ml-0.5 group-dc-hover/product:ml-0';
    return (_jsxs("span", { className: cn('flex shrink-0 items-center transition-[gap] duration-250 ease-[ease]', collapsed ? 'group-dc-hover/product:gap-1.5 group-dc-hover/product:p-0.5' : 'flex-wrap gap-1.5 p-0.5'), children: [shown.map(({ label, color, owned, light }, i) => (_jsx(Tooltip, { label: owned ? 'Acquired' : undefined, children: _jsx("button", { type: "button", "aria-label": owned ? `${label}, Acquired` : label, "aria-pressed": i === at, className: cn(dot, i > 0 && overlap, HOVERED_VARIANT, i === at && selectedClass), style: { backgroundColor: color, zIndex: variants.length - Math.abs(at - i) }, onClick: () => select(label), onPointerEnter: () => onPreview?.(label), onPointerLeave: () => onPreview?.(), children: owned && _jsx(Icon, { name: "checkmark-small-bold", className: cn(grow, light ? 'text-black' : 'text-white', collapsed ? 'size-3 group-dc-hover/product:size-4' : 'size-4') }) }) }, label))), hasMore && (_jsx("button", { type: "button", "aria-label": "See more variants", "aria-pressed": overflowSelected, style: { zIndex: overflowSelected ? variants.length + 1 : 0 }, className: cn(dot, overlap, 'bg-dc-control-overlay-secondary-background text-white shadow-[0_0_0_1px_var(--dc-control-overlay-secondary-border-hover),0_0_0_2px_var(--dc-background-base-low)]', HOVERED_VARIANT, overflowSelected && selectedClass), onClick: onMore, children: _jsx(Icon, { name: "plus-small", className: cn(grow, collapsed ? 'size-3.5 group-dc-hover/product:size-4.5' : 'size-4.5') }) }))] }));
}
const BUNDLE_FADE = cn('absolute inset-x-0 bottom-0 h-[100px] [--dc-fade:var(--dc-background-base-lowest)] dc-light:[--dc-fade:#fff]', 'bg-[linear-gradient(to_top,rgb(from_var(--dc-fade)_r_g_b/.92)_0,rgb(from_var(--dc-fade)_r_g_b/.9)_15%,rgb(from_var(--dc-fade)_r_g_b/.85)_30%,rgb(from_var(--dc-fade)_r_g_b/.72)_42%,rgb(from_var(--dc-fade)_r_g_b/.58)_50%,rgb(from_var(--dc-fade)_r_g_b/.38)_58%,rgb(from_var(--dc-fade)_r_g_b/.15)_66%,rgb(from_var(--dc-fade)_r_g_b/0)_74%)]', 'after:absolute after:inset-0 after:opacity-0 after:transition-opacity after:duration-300 after:ease-[ease] group-dc-hover/product:after:opacity-100', 'after:bg-[linear-gradient(to_top,var(--dc-fade)_52%,rgb(from_var(--dc-fade)_r_g_b/.95)_62%,rgb(from_var(--dc-fade)_r_g_b/.78)_72%,rgb(from_var(--dc-fade)_r_g_b/.4)_82%,rgb(from_var(--dc-fade)_r_g_b/.12)_91%,rgb(from_var(--dc-fade)_r_g_b/0)_100%)]');
export function ProductCard({ name, badge, badgeIcon, variants, selectedVariant, bundle, wishlisted, wishlistable = true, buttonLabel, giftable = true, hovered, className, children, onClick, onSelectVariant, onPreviewVariant, onWishlist, onGift, ...price }) {
    const unlock = price.state === 'nitro' && !price.nitro;
    const showGift = giftable && price.orbPrice === undefined && price.state !== 'free' && price.state !== 'nitro';
    return (_jsxs("article", { "data-discord-hovered": hovered || undefined, className: cn('group/product relative flex h-full min-h-[246px] w-full min-w-[246px] cursor-pointer overflow-hidden rounded-[8px] border-2 border-dc-border-muted bg-dc-background-base-low font-dc transition-colors duration-200 dc-hover:border-dc-border-subtle', className), children: [_jsx("div", { className: cn('absolute inset-0 flex items-center justify-center px-2 pb-14 transition-[translate] duration-250 ease-[ease]', !bundle && 'group-dc-hover/product:-translate-y-1.5'), children: children }), bundle ? _jsx("div", { className: BUNDLE_FADE }) : _jsx("div", { className: "absolute inset-x-0 bottom-0 h-[146px] bg-[linear-gradient(to_top,var(--dc-background-base-lowest),color-mix(in_oklab,var(--dc-background-base-lowest)_80%,transparent)_30%,transparent)] dc-light:bg-[linear-gradient(to_top,#fff_0,#ffffffd6_40%,#fff0_100%)]" }), _jsxs("div", { className: "relative flex min-w-0 flex-1 flex-col", children: [_jsx("button", { type: "button", "aria-label": name, className: "dc-focus-ring absolute inset-0 cursor-pointer", onClick: onClick }), _jsxs("div", { className: "flex items-start justify-between gap-2 p-3", children: [badge && _jsx(Badge, { variant: "inverted", icon: badgeIcon, className: "self-start", children: badge }), price.state !== 'owned' && _jsx(WishlistButton, { size: "md", defaultSelected: wishlisted, disabled: !wishlistable, onChange: onWishlist, className: "relative ml-auto not-aria-pressed:not-group-dc-hover/product:pointer-events-none not-aria-pressed:not-group-dc-hover/product:opacity-0" })] }), _jsxs("div", { className: "mt-auto p-3", children: [_jsxs("div", { className: "flex items-end justify-between gap-3", children: [_jsxs("div", { className: "flex min-w-0 flex-col", children: [_jsx("h3", { className: "truncate text-[16px]/[20px] font-medium text-dc-text-strong dc-light:text-shadow-[0_0_4px_var(--dc-background-base-low)]", children: name }), _jsx("div", { className: "grid grid-rows-[1fr] content-end pt-1 transition-[grid-template-rows,padding-top,opacity] duration-250 ease-[ease] group-dc-hover/product:grid-rows-[0fr] group-dc-hover/product:pt-0 group-dc-hover/product:opacity-0", children: _jsx("div", { className: "flex min-h-0 overflow-hidden", children: _jsx(ProductCardPrice, { stacked: variants !== undefined, ...price }) }) })] }), variants && _jsx(ProductCardVariants, { variants: variants, selected: selectedVariant, maxVisible: 4, collapsed: true, onSelect: onSelectVariant, onPreview: onPreviewVariant, onMore: onClick })] }), _jsx("div", { className: "grid translate-y-1/5 grid-rows-[0fr] content-end opacity-0 transition-[grid-template-rows,padding-top,opacity,translate] duration-250 ease-out group-dc-hover/product:translate-y-0 group-dc-hover/product:grid-rows-[1fr] group-dc-hover/product:pt-1.5 group-dc-hover/product:opacity-100", children: _jsxs("div", { className: "flex min-h-0 min-w-0 gap-2 overflow-hidden group-dc-hover/product:overflow-visible", children: [_jsx(Button, { variant: unlock ? 'expressive' : 'primary', icon: unlock ? 'nitro-wheel' : undefined, size: "md", className: "min-w-0 flex-1", onClick: onClick, children: _jsx(ProductCardAction, { label: buttonLabel, ...price }) }), showGift && _jsx(Button, { variant: "primary", size: "md", icon: "gift", label: "Send a gift", onClick: onGift })] }) })] })] })] }));
}
export function ProductCardAction({ label, price, orbPrice, insufficientOrbs, state, nitro }) {
    if (label)
        return label;
    if (state === 'owned')
        return 'Use Now';
    if (state === 'nitro' && !nitro)
        return 'Unlock with Nitro';
    if (state === 'free' || state === 'nitro')
        return 'Add to your collection';
    if (state)
        return 'View Details';
    if (insufficientOrbs)
        return price && orbPrice !== undefined ? 'Payment Options' : 'View Details';
    if (orbPrice === undefined)
        return price === undefined ? 'View Details' : `Buy for ${price}`;
    return _jsxs("span", { className: "flex items-center gap-1", children: ["Redeem ", _jsx(Icon, { name: "orbs", size: 18 }), " ", orbPrice] });
}
