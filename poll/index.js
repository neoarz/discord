'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { cn, moveFocus } from '../utils.js';
import { Button } from '../button/index.js';
import { Emoji } from '../emoji/index.js';
import { IconCircleCheck, Icon } from '../icon/index.js';
import { MarkdownInline } from '../markdown/index.js';
import { Tooltip } from '../tooltip/index.js';
const answerId = ({ id, text }) => id ?? text;
export function Poll({ question, answers, defaultState = 'voting', remaining = '24h left', multiple = false, readOnly, onVote, onShowVoters, className }) {
    const initial = answers.filter(({ selected }) => selected).map(answerId);
    const [view, setView] = useState(defaultState);
    const [picked, setPicked] = useState(initial);
    const [hasVoted, setHasVoted] = useState(defaultState !== 'voting' && initial.length > 0);
    const name = useId();
    const firstAnswer = useRef(null);
    const action = useRef(null);
    const previousView = useRef(view);
    useLayoutEffect(() => {
        if (previousView.current !== view) {
            const target = view === 'voting' ? firstAnswer : action;
            target.current?.focus();
            previousView.current = view;
        }
    }, [view]);
    const [isFresh, setIsFresh] = useState(false);
    const isClosed = view === 'closed';
    // The votes given include your own when the poll starts with your vote.
    const counts = answers.map((answer) => {
        const { voteCount = 0, selected } = answer;
        return voteCount - Number(defaultState !== 'voting' && selected === true) + Number(hasVoted && picked.includes(answerId(answer)));
    });
    const total = counts.reduce((sum, votes) => sum + votes, 0);
    const totalLabel = `${total.toLocaleString('en-US')} ${total === 1 ? 'vote' : 'votes'}`;
    const mostVotes = Math.max(...counts);
    function pick(text) {
        if (!multiple)
            setPicked([text]);
        else
            setPicked(picked.includes(text) ? picked.filter((other) => other !== text) : [...picked, text]);
    }
    function vote() {
        setHasVoted(true);
        setIsFresh(true);
        setView('results');
        onVote?.(picked);
    }
    function show(next) {
        if (hasVoted)
            onVote?.([]);
        setHasVoted(false);
        setIsFresh(false);
        setPicked([]);
        setView(next);
    }
    return (_jsxs("div", { className: cn('my-1 w-full max-w-[472px] [&_code]:[white-space:inherit] min-w-[302px] overflow-hidden rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-4 text-[14px]/[18px]', className), children: [_jsxs("div", { className: "mr-8 wrap-anywhere", children: [_jsx("h4", { className: "text-[16px]/[20px] font-medium text-dc-text-strong", children: _jsx(MarkdownInline, { type: "poll", children: question }) }), !isClosed && !readOnly && _jsx("p", { className: "mt-1 text-dc-text-muted", children: multiple ? 'Select one or more answers' : 'Select one answer' })] }), _jsx("div", { className: "mt-2 mb-4 grid auto-rows-fr gap-2", onKeyDown: (event) => {
                    if (event.key === 'ArrowUp' || event.key === 'ArrowDown')
                        moveFocus(event, 'input');
                }, children: answers.map((answer, index) => {
                    const votes = counts[index] ?? 0;
                    const isPicked = picked.includes(answerId(answer));
                    if (view === 'voting' && readOnly)
                        return _jsx("div", { className: ANSWER_CLASS, children: _jsx(AnswerText, { answer: answer }) }, answerId(answer));
                    if (view === 'voting') {
                        return (_jsxs("label", { className: cn(ANSWER_CLASS, 'cursor-pointer transition-[background-color,outline-color] duration-170 ease-[ease]', isPicked ? 'outline-dc-control-brand-foreground' : 'hover:outline-dc-border-strong', 'dc-focus-ring'), children: [_jsx("input", { ref: index === 0 ? firstAnswer : undefined, type: multiple ? 'checkbox' : 'radio', name: name, checked: isPicked, onClick: () => !multiple && isPicked && setPicked([]), onChange: () => pick(answerId(answer)), onKeyDown: (event) => {
                                        if (event.key !== 'Enter')
                                            return;
                                        event.preventDefault();
                                        event.currentTarget.click();
                                    }, className: "peer sr-only" }), _jsx(AnswerText, { answer: answer }), _jsx(SelectionMark, { isSelected: isPicked, isMultiple: multiple })] }, answerId(answer)));
                    }
                    return (_jsx(AnswerResult, { answer: answer, votes: votes, percent: total === 0 ? 0 : Math.round((votes / total) * 100), isOwn: hasVoted && isPicked, isWinner: isClosed && total > 0 && votes === mostVotes, isClosed: isClosed, isFresh: isFresh, onShowVoters: readOnly ? undefined : () => onShowVoters?.(answerId(answer)) }, answerId(answer)));
                }) }), _jsxs("div", { className: "flex min-h-[38px] flex-wrap items-center gap-4 font-medium text-dc-text-strong", children: [_jsx("div", { className: "mr-auto whitespace-nowrap", children: readOnly && !isClosed ? _jsx("span", { className: "font-normal text-dc-text-muted", children: "View original message to interact" }) : (_jsxs(_Fragment, { children: [readOnly ? _jsx("span", { className: "font-normal text-dc-text-muted", children: totalLabel }) : _jsx("button", { type: "button", className: TEXT_BUTTON_CLASS, onClick: () => onShowVoters?.(), children: totalLabel }), _jsxs("span", { className: "font-normal text-dc-text-muted", children: [_jsx("span", { className: "mx-2", children: "\u2219" }), isClosed ? 'Poll closed' : remaining] })] })) }), !readOnly && view === 'voting' && _jsx("button", { type: "button", className: TEXT_BUTTON_CLASS, onClick: () => show('results'), children: "Show results" }), !readOnly && view === 'voting' && _jsx(Button, { variant: "primary", size: "sm", disabled: picked.length === 0, onClick: vote, children: "Vote" }), !readOnly && view === 'results' && hasVoted && _jsx(Button, { ref: action, variant: "secondary", size: "sm", onClick: () => show('voting'), children: "Remove Vote" }), !readOnly && view === 'results' && !hasVoted && _jsx(Button, { ref: action, variant: "secondary", size: "sm", onClick: () => show('voting'), children: "Go back to vote" })] })] }));
}
const LIST_FORMAT = new Intl.ListFormat('en');
function voterList(userNames, votes) {
    const others = votes - userNames.length;
    return LIST_FORMAT.format(others > 0 ? [...userNames, `${others} ${others === 1 ? 'other' : 'others'}`] : userNames);
}
const TEXT_BUTTON_CLASS = 'dc-focus-ring cursor-pointer rounded-[4px] hover:underline';
const ANSWER_CLASS = 'relative isolate flex min-h-[50px] items-center gap-2 overflow-hidden rounded-[8px] bg-dc-background-mod-muted px-4 py-2 outline outline-transparent';
function AnswerText({ answer }) {
    return (_jsxs(_Fragment, { children: [answer.emoji && _jsx(Emoji, { value: answer.emoji, className: "mr-0.5 size-6" }), _jsx("span", { className: "mr-auto min-w-0 font-semibold wrap-anywhere", children: _jsx(MarkdownInline, { type: "poll", children: answer.text }) })] }));
}
function AnswerResult({ answer, votes, percent, isOwn, isWinner, isClosed, isFresh, onShowVoters }) {
    const isOpenVote = isOwn && !isClosed;
    const label = `${votes.toLocaleString('en-US')} ${votes === 1 ? 'vote' : 'votes'}`;
    const voteButton = onShowVoters ? _jsx("button", { type: "button", className: cn(TEXT_BUTTON_CLASS, 'text-dc-text-strong'), onClick: onShowVoters, children: label }) : _jsx("span", { children: label });
    return (_jsxs("div", { className: cn(ANSWER_CLASS, isOpenVote && 'outline-dc-control-brand-foreground', isWinner && 'outline-dc-status-positive'), children: [_jsx("span", { className: cn('absolute inset-y-0 left-0 -z-10 bg-dc-background-mod-normal', isFresh && 'animate-dc-poll-bar', isOpenVote && 'bg-dc-background-brand/20', isWinner && 'bg-dc-polls-victor-fill'), style: { width: `${percent}%` } }), _jsx(AnswerText, { answer: answer }), _jsx("span", { className: "shrink-0 text-[12px]/[16px] font-semibold", children: answer.userNames?.length ? (_jsx(Tooltip, { label: _jsx("span", { className: "font-normal text-dc-text-muted", children: voterList(answer.userNames.slice(0, 3), votes) }), children: voteButton })) : voteButton }), _jsxs("span", { className: "shrink-0 text-[16px]/[20px] font-semibold", children: [percent, "%"] }), isOwn && _jsx("span", { className: "sr-only", children: "You voted for this answer" }), isOwn && (_jsx(IconCircleCheck, { className: cn('shrink-0 text-dc-background-brand', isClosed && 'text-dc-text-strong [&>circle]:fill-dc-background-mod-muted', isWinner && 'text-[#008545] [&>circle]:fill-white') }))] }));
}
function SelectionMark({ isSelected, isMultiple }) {
    if (isMultiple) {
        return (_jsx("span", { className: cn('flex size-5 shrink-0 items-center justify-center rounded-[3px] border-2 border-dc-text', isSelected && 'border-0 bg-dc-background-brand text-white'), children: isSelected && _jsx(Icon, { name: "checkmark-large", size: 17 }) }));
    }
    return (_jsx("span", { className: "m-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-dc-text", children: isSelected && _jsx("span", { className: "size-2.5 rounded-full bg-dc-control-brand-foreground" }) }));
}
