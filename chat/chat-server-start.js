'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import appImage from '../assets/server-start/app.js';
import boostImage from '../assets/server-start/boost.js';
import downloadImage from '../assets/server-start/download.js';
import inviteImage from '../assets/server-start/invite.js';
import messageImage from '../assets/server-start/message.js';
import personalizeImage from '../assets/server-start/personalize.js';
const STEPS = {
    invite: 'Invite your friends',
    personalize: 'Personalize your server with an icon',
    message: 'Send your first message',
    download: 'Download the Discord App',
    app: 'Add your first app',
    boost: 'Unlock perks for everyone with Boosts',
};
const STEP_IMAGES = {
    app: appImage,
    boost: boostImage,
    download: downloadImage,
    invite: inviteImage,
    message: messageImage,
    personalize: personalizeImage,
};
const SENTENCES = {
    owner: 'This is your brand new, shiny server.',
    member: 'This is a brand new, shiny server.',
    old: 'This is the beginning of this server.',
};
/** The first thing in the first channel of a new server. Use it in place of a ChatStart. */
export function ChatServerStart({ serverName, type = 'owner', steps = [], completed = [], onStepClick, className }) {
    return (_jsx("div", { className: cn('flex flex-col items-center px-4 pt-4 font-dc text-[14px]/[18px] font-(--dc-weight-body) text-dc-text', className), children: _jsxs("div", { className: "flex max-w-[400px] flex-col items-center", children: [_jsxs("h3", { className: "text-center text-[32px]/[40px] font-medium text-dc-text-strong", children: [_jsx("span", { className: "block", children: "Welcome to" }), _jsx("span", { className: "block", children: serverName })] }), _jsxs("p", { className: cn('mt-2 text-center', steps.length > 0 && 'mb-3'), children: [SENTENCES[type], steps.length > 0 && _jsxs(_Fragment, { children: [' Here are some steps to help you get started. For more, check out our ', _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: () => onStepClick?.('guide'), children: "Getting Started guide" }), "."] })] }), steps.map((step) => {
                    const isDone = completed.includes(step);
                    return (_jsxs("button", { type: "button", className: "dc-focus-ring mt-2 flex cursor-pointer items-center self-stretch rounded-[8px] border border-dc-border-subtle bg-dc-background-mod-muted p-4 text-start transition-[background-color] duration-200 hover:bg-dc-background-mod-subtle", onClick: () => onStepClick?.(step), children: [_jsx("img", { className: cn('size-6 shrink-0', isDone && 'opacity-60'), src: STEP_IMAGES[step], alt: "" }), _jsx("span", { className: cn('mr-4 ml-3 grow font-semibold text-dc-text-strong', isDone && 'opacity-60'), children: STEPS[step] }), isDone
                                ? _jsx(Icon, { name: "checkmark-large", size: 24, className: "box-border shrink-0 rounded-full bg-dc-status-positive p-1 text-white opacity-60" })
                                : _jsx(Icon, { name: "chevron-small-right", size: 24, className: "shrink-0 text-dc-icon-muted" })] }, step));
                })] }) }));
}
