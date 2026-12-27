'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { QUEST_CARD_BUTTONS, QuestCard } from '../quest-card/index.js';
import missingQuestImage from '../assets/missing-quest.js';
export function QuestEmbed({ state = 'available', buttonLabel = state === 'accepted' ? 'Claim Reward' : QUEST_CARD_BUTTONS[state].label, endsAt, blocked, endedAt, linkLabel, onLinkClick, loading, onClick, onLearnMore, className, ...props }) {
    const showLink = endedAt && state !== 'completed' && linkLabel;
    return (_jsx(QuestCard, { state: state, expired: Boolean(endedAt), endsAt: endedAt ? undefined : endsAt, className: cn('max-w-[425px]', className), actions: blocked ? (_jsxs(_Fragment, { children: [_jsx(Button, { variant: "secondary", size: "md", disabled: true, children: "Temporarily Unavailable" }), _jsx(Button, { size: "md", variant: "primary", onClick: onClick, children: "Why?" })] })) : (_jsxs(_Fragment, { children: [_jsx(Button, { variant: "secondary", size: "md", onClick: showLink ? onLinkClick : onLearnMore, children: showLink || 'Learn More' }), endedAt ? _jsxs(Button, { variant: "secondary", size: "md", disabled: true, children: ["Quest Ended ", endedAt] }) : _jsx(Button, { size: "md", variant: "primary", loading: loading, disabled: state === 'accepted' && !onClick, onClick: onClick, children: buttonLabel })] })), ...props }));
}
const REASONS = {
    region: "You're not eligible for this quest. Check out the Quests tab at the top of the Direct Messages list for available Quests!",
    private: 'This quest cannot be shared. Check out the Quests tab at the top of the Direct Messages list for available Quests!',
    mobile: "It's only available on mobile devices! You can find mobile quests in the settings of your iOS / Android Discord app",
    unknown: 'Something went wrong here. Try refreshing your client, or check out the Quests tab at the top of the Direct Messages list for available Quests!',
};
export function QuestEmbedUnavailable({ reason = 'region', className, onClick }) {
    return (_jsx("div", { className: cn('@container mb-4 w-full max-w-[660px] min-w-70 font-dc', className), children: _jsxs("article", { className: "flex flex-col-reverse @min-[461px]:h-[250px] @min-[461px]:flex-row", children: [_jsxs("div", { className: "flex flex-1 flex-col rounded-b-[8px] bg-dc-background-base-lowest p-4 dc-light:bg-dc-background-base-lower @min-[461px]:rounded-l-[8px] @min-[461px]:rounded-br-none @min-[461px]:pt-[38px]", children: [_jsx("h3", { className: "text-[20px]/[24px] font-semibold text-dc-text-strong @min-[461px]:text-[24px]/[32px]", children: "This was a Quest but..." }), _jsx("p", { className: "text-[12px]/[16px] font-medium text-dc-text @min-[461px]:text-[14px]/[18px]", children: REASONS[reason] }), _jsx(Button, { size: "md", variant: "primary", className: "mt-[50px] @min-[461px]:mt-auto @min-[461px]:self-start", onClick: onClick, children: "View Quests" })] }), _jsx("div", { className: "flex flex-1 items-center justify-center rounded-r-[8px] bg-dc-background-base-lower p-4 dc-light:bg-dc-background-mod-normal", children: _jsx("img", { className: "h-[180px] w-full object-contain", src: missingQuestImage, alt: "" }) })] }) }));
}
