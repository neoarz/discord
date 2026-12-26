'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { SystemMessageLink } from './system-message-link.js';
import nitroTrialImage from '../assets/nitro-trial.js';
export function SystemMessageNitroCard({ children, onGetNitro }) {
    return (_jsxs("div", { "data-discord-system-message": "", "data-discord-group": "", className: "relative mt-[17px] rounded-r-[4px] py-0.5 pr-6 pl-[72px] hover:bg-dc-message-background-hover [[data-discord-system-message]+&]:mt-0", children: [_jsx("span", { className: "absolute inset-y-0 left-0 flex w-[72px] items-center justify-center text-dc-premium-nitro-pink-light", children: _jsx(Icon, { name: "bell", size: 24 }) }), _jsx("div", { className: "w-fit pt-3", children: _jsxs("div", { className: "flex rounded-[8px] bg-dc-background-mod-normal p-4 text-[14px]/[18px] font-medium text-dc-text dc-light:bg-dc-background-base-low", children: [_jsxs("div", { children: [children, _jsxs("div", { className: "mt-0.5 flex items-center gap-1 text-[12px]/[16px] text-dc-premium-nitro-pink-light", children: [_jsx(Icon, { name: "nitro-wheel", size: 16 }), "Powered by Nitro"] })] }), _jsx("div", { className: "ml-6 pt-0.5", children: _jsxs("button", { type: "button", className: "dc-focus-ring flex h-8 cursor-pointer items-center rounded-[8px] bg-linear-to-r from-dc-premium-tier-2-purple-for-gradients via-dc-premium-tier-2-purple-for-gradients-2 to-dc-premium-tier-2-pink-for-gradients px-4 whitespace-nowrap text-white", onClick: onGetNitro, children: [_jsx(Icon, { name: "nitro-wheel", size: 24, className: "h-4" }), "Get Nitro"] }) })] }) })] }));
}
export function SystemMessageTrialCard({ userName, own, expired, hasNitro, expires, onAction }) {
    const { title, description } = trialText(userName, own, expired, hasNitro);
    return (_jsx("div", { "data-discord-system-message": "", "data-discord-group": "", className: "relative mt-[17px] rounded-r-[4px] py-0.5 pr-6 pl-[72px] text-[16px]/[20px] font-medium text-dc-text-strong hover:bg-dc-message-background-hover [[data-discord-system-message]+&]:mt-0", children: _jsxs("div", { className: "relative border-l-2 border-dc-icon-strong px-4 py-3", children: [_jsx("span", { className: "absolute right-full flex h-[1lh] w-[72px] items-center justify-center text-dc-icon-strong", children: _jsx(Icon, { name: "nitro-wheel", size: 24 }) }), own ? `You sent ${userName} a Nitro Trial` : (_jsxs(_Fragment, { children: [userName, " sent you a Nitro Trial. ", _jsx(SystemMessageLink, { onClick: () => onAction?.('learn-more'), children: "Learn more" })] })), _jsxs("div", { className: "mt-4 flex h-[200px] w-[580px] max-w-full items-center gap-6 rounded-[16px] bg-dc-background-mod-subtle px-6 py-7", children: [_jsx("img", { className: "h-[84px] w-36 shrink-0", src: nitroTrialImage, alt: "" }), _jsxs("div", { className: "flex min-w-0 flex-col gap-6", children: [_jsxs("div", { className: "flex flex-col gap-1", children: [_jsx("div", { className: "text-[14px]/[18px] font-semibold", children: title }), _jsx("div", { className: "text-dc-text-subtle", children: description })] }), _jsxs("div", { className: "flex items-center gap-6", children: [own
                                            ? _jsx(Button, { onClick: () => onAction?.('select-friends'), children: "Select Friends" })
                                            : _jsx(Button, { variant: "expressive", icon: "nitro-wheel", disabled: expired, onClick: () => onAction?.('start-trial'), children: "Start Trial" }), !own && expires && _jsx("span", { className: "text-dc-text-subtle", children: expires })] })] })] })] }) }));
}
function trialText(userName, own = false, expired = false, hasNitro = false) {
    if (own && hasNitro)
        return { title: `${userName} already has Nitro`, description: 'Pick someone new and share the 2-week Nitro trial with them instead. Learn more' };
    if (own)
        return { title: 'Your Nitro Trial was delivered', description: `Thanks to you, ${userName} will get to enjoy Nitro. You’re on a roll, how about sending another?` };
    if (expired)
        return { title: 'This Nitro Trial is expired', description: `Don't give up hope. Hit up ${userName} and see if they'll resend it to you. Maybe say please?` };
    return { title: 'Surprise, 2 weeks of Nitro is now yours', description: `Wow, you have a great friend! ${userName} just sent you a 2-week Nitro Trial. Isn't friendship just beautiful?` };
}
