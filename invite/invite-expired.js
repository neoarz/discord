'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Icon } from '../icon/index.js';
import { InviteBox, InviteText } from './invite-box.js';
export function InviteExpired({ own, banned, error, className }) {
    if (error) {
        return (_jsxs(InviteBox, { strong: true, title: own ? 'You sent an invite, but...' : 'You received an invite, but...', className: className, children: [_jsx(InviteExpiredIcon, {}), _jsx(InviteText, { title: error.title, titleClass: EXPIRED_TITLE_CLASS, children: error.description })] }));
    }
    const advice = banned ? "Uh-oh. Looks like you've been banned." : 'Ask for a new invite';
    return (_jsx(InviteBox, { title: own ? 'You sent an invite, but' : "You've been invited, but", className: className, children: _jsxs("div", { className: "flex max-w-full items-center gap-4", children: [_jsx(InviteExpiredIcon, {}), _jsx(InviteText, { title: "Invalid Invite", titleClass: "mb-1 font-medium text-dc-text-feedback-critical", children: own ? 'Try sending a new invite' : advice })] }) }));
}
export const EXPIRED_TITLE_CLASS = 'font-semibold whitespace-normal text-dc-text-feedback-critical';
export function InviteExpiredIcon() {
    return (_jsx("span", { className: "flex size-12 shrink-0 items-center justify-center rounded-[12px] border border-[#d22d391f] bg-[#d22d391f] text-dc-icon-feedback-critical", children: _jsx(Icon, { name: "envelope", size: 26 }) }));
}
export function InviteResolving({ className }) {
    return _jsx(InviteBox, { strong: true, title: "Resolving Invite", className: className, children: _jsx(InviteSkeleton, {}) });
}
const RESOLVING_MASK = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='259' height='50' viewBox='6.122 5.864 259 50'%3E%3Cpath fill-rule='evenodd' d='M68.122 11.864h124a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3h-124a3 3 0 0 1-3-3v-14a3 3 0 0 1 3-3m0 24h194a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-194a3 3 0 0 1-3-3v-10a3 3 0 0 1 3-3m-42.77-30h11.54c6.687 0 9.112.696 11.556 2.003a13.63 13.63 0 0 1 5.67 5.67c1.31 2.447 2.004 4.87 2.004 11.557v11.54c0 6.687-.696 9.112-2.003 11.556a13.63 13.63 0 0 1-5.67 5.67c-2.447 1.31-4.87 2.004-11.557 2.004h-11.54c-6.687 0-9.112-.696-11.556-2.003a13.63 13.63 0 0 1-5.67-5.67c-1.31-2.447-2.004-4.87-2.004-11.557v-11.54c0-6.687.696-9.112 2.003-11.556a13.63 13.63 0 0 1 5.67-5.67c2.447-1.31 4.87-2.004 11.557-2.004'/%3E%3C/svg%3E")`;
export function InviteSkeleton() {
    return (_jsxs("div", { "aria-hidden": true, className: "flex w-full flex-wrap items-center gap-4 overflow-hidden", children: [_jsx("span", { className: "relative h-[50px] shrink-0 grow-1000 basis-[259px] overflow-hidden", style: { maskImage: RESOLVING_MASK, maskRepeat: 'no-repeat' }, children: _jsx(Sweep, {}) }), _jsx("span", { className: "relative h-[38px] min-w-[66px] flex-1 overflow-hidden rounded-[3px]", children: _jsx(Sweep, {}) })] }));
}
function Sweep() {
    return _jsx("span", { className: "absolute inset-y-0 left-0 w-[760px] bg-[linear-gradient(to_right,var(--dc-primary-600),var(--dc-primary-500),var(--dc-primary-600))] animate-[dc-invite-resolving_4s_ease-in-out_infinite] dc-light:bg-[linear-gradient(to_right,var(--dc-primary-100),var(--dc-primary-200),var(--dc-primary-100))]" });
}
