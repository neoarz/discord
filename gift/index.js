'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import giftBoxImage from '../assets/gift-box.js';
export function GiftLoading({ horizontal, className }) {
    const card = _jsx("div", { "aria-label": "Loading", className: cn('w-[250px] rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-1 transition-colors duration-200 hover:bg-dc-background-surface-higher', horizontal === undefined ? SHAPES.expired.tile : horizontal ? SHAPES.horizontal.tile : SHAPES.vertical.tile, horizontal !== undefined && className) });
    return horizontal === undefined ? _jsx("div", { className: cn('@container w-full', className), children: card }) : card;
}
const SHAPES = {
    vertical: { tile: 'h-[310px] flex-col', media: 'h-32', box: 'bottom-[18px] left-[33px] w-[174px]' },
    horizontal: { tile: 'h-[183px] w-[670px] flex-row-reverse', media: 'w-[305px]', box: 'bottom-6 left-9 w-[234px]' },
    expired: { tile: 'h-[310px] flex-col @min-[660px]:h-[183px] @min-[660px]:w-[670px] @min-[660px]:flex-row-reverse', media: '', box: '' },
    auto: {
        tile: 'h-[310px] flex-col @min-[661px]:h-[183px] @min-[661px]:min-h-0 @min-[661px]:w-[670px] @min-[661px]:flex-row-reverse',
        media: 'h-32 @min-[661px]:h-auto @min-[661px]:w-[305px]',
        box: 'bottom-[18px] left-[33px] w-[174px] @min-[661px]:bottom-6 @min-[661px]:left-9 @min-[661px]:w-[234px]',
    },
};
export function Gift({ title, children, image, state = 'open', own, launchable, actionLabel = launchable && state !== 'expired' ? 'Launch Game' : state === 'claimed' ? 'Claimed' : 'Accept', giftBack, inLibrary, redeemable = true, hoursLeft, copiesLeft, unverified, horizontal, onAction, onGiftBack, onOpenLibrary, onVerify, className }) {
    const isExpired = state === 'expired';
    const isDisabled = isExpired ? !own : !launchable && (unverified || inLibrary || !redeemable || state !== 'open');
    const automatic = isExpired ? SHAPES.expired : SHAPES.auto;
    const shape = horizontal === undefined ? automatic : horizontal ? SHAPES.horizontal : SHAPES.vertical;
    const expiry = !inLibrary && hoursLeft !== undefined && state === 'open' && _jsxs(_Fragment, { children: ["Expires in ", hoursLeft, " ", hoursLeft === 1 ? 'hour' : 'hours'] });
    const tile = (_jsxs("section", { className: cn('flex w-[250px] overflow-hidden rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-1 text-dc-text-strong transition-colors duration-200 hover:bg-dc-background-surface-higher', shape.tile, giftBack && 'h-auto', giftBack && (horizontal ? 'min-h-[183px]' : 'min-h-[310px]'), giftBack && horizontal === undefined && '@min-[661px]:h-auto @min-[661px]:min-h-[183px]', horizontal !== undefined && className), children: [!isExpired && (_jsx("div", { className: cn('relative shrink-0 overflow-hidden', shape.media, image && !horizontal && 'h-[134.4px]'), children: image ? _jsx("img", { className: "size-full object-cover object-top", src: image, alt: "" }) : _jsx("img", { className: cn('absolute', shape.box), src: giftBoxImage, alt: "" }) })), _jsxs("div", { className: "flex min-h-0 min-w-0 flex-auto flex-col p-3", children: [_jsx("h3", { className: "text-[18px]/[1.2] font-semibold", children: title }), _jsxs("div", { className: "mt-2 flex-auto overflow-hidden text-[15px]/[1.3] text-dc-text [&_strong]:font-semibold", children: [unverified ? _jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: onVerify, children: "Verify your account" }), " before claiming this gift."] }) : children, giftBack && expiry && _jsx("div", { className: "mt-1 text-dc-text-muted", children: expiry })] }), _jsxs("div", { className: "mt-3 flex items-end justify-between gap-2", children: [_jsxs("div", { className: cn('flex', giftBack && 'flex-wrap gap-2'), children: [_jsx(Button, { variant: giftBack && isDisabled ? 'secondary' : 'primary', size: "sm", disabled: isDisabled, onClick: onAction, children: isExpired && own ? 'Gift Inventory' : actionLabel }), giftBack && _jsx(Button, { variant: isDisabled ? 'primary' : 'secondary', size: "sm", icon: "gift", onClick: onGiftBack, children: "Gift Back" }), inLibrary && !isExpired && (_jsxs("button", { type: "button", className: cn('dc-focus-ring flex cursor-pointer items-center rounded-[4px] font-medium text-white/60 dc-light:text-[#84858d]', !giftBack && 'ml-2.5'), onClick: onOpenLibrary, children: [_jsx(Icon, { name: "inventory", size: 24, className: "mr-1.5" }), "In library"] }))] }), (copiesLeft || (!giftBack && expiry)) && (_jsxs("div", { className: "text-right text-[12px]/[16px] font-medium text-[#84858d]", children: [copiesLeft && _jsx("div", { children: copiesLeft }), !giftBack && expiry && _jsx("div", { children: expiry })] }))] })] })] }));
    return horizontal === undefined ? _jsx("div", { className: cn('@container w-full', className), children: tile }) : tile;
}
