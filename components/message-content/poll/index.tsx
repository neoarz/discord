import { useId, useLayoutEffect, useRef, useState } from 'react';
import { cn, moveFocus } from '#utils';
import { Button } from '#components/button';
import { Emoji } from '#components/emoji';
import { IconCircleCheck, Icon } from '#components/icon';
import { MarkdownInline } from '#components/markdown';
import { Tooltip } from '#components/tooltip';

export interface PollAnswer {
  /** Tells answers apart. You only need it when two of them have the same text. */
  readonly id?: string;
  /** The answer. Bold, italic, inline code and timestamps work. */
  readonly text: string;
  /** An emoji before the text, or the URL of a custom one. */
  readonly emoji?: string;
  /** How many people picked it. In a poll that starts with results, it includes your own vote. */
  readonly voteCount?: number;
  /** Some of the people who picked it, in the tooltip of the number of votes. The first three are written, the rest are counted from `voteCount`. */
  readonly userNames?: readonly string[];
  /** You picked this answer. */
  readonly selected?: boolean;
}

export interface PollProps {
  /** The question. Bold, italic, inline code and timestamps work. */
  question: string;
  /** The answers, from top to bottom. */
  answers: readonly PollAnswer[];
  /** `voting` starts with the form, `results` with the votes of an open poll, and `closed` with the final result. */
  defaultState?: 'voting' | 'results' | 'closed';
  /** The time left, as you want it written. A closed poll does not show it. */
  remaining?: string;
  /** Lets people pick more than one answer. */
  multiple?: boolean;
  /** Draws the poll as in a forward: nobody can vote, and a line points to the original message. */
  readOnly?: boolean;
  /** Called with the `id` or the text of the answers you picked when you vote, and with an empty list when you remove your vote. */
  onVote?: (answers: readonly string[]) => void;
  /** Called by the number of votes, with the answer it belongs to, or without one for the total. Discord then lists who voted. */
  onShowVoters?: (answer?: string) => void;
  /** Classes for the box. */
  className?: string;
}

const answerId = ({ id, text }: PollAnswer) => id ?? text;

export function Poll({ question, answers, defaultState = 'voting', remaining = '24h left', multiple = false, readOnly, onVote, onShowVoters, className }: PollProps) {
  const initial = answers.filter(({ selected }) => selected).map(answerId);
  const [view, setView] = useState(defaultState);
  const [picked, setPicked] = useState<readonly string[]>(initial);
  const [hasVoted, setHasVoted] = useState(defaultState !== 'voting' && initial.length > 0);
  const name = useId();
  const firstAnswer = useRef<HTMLInputElement>(null);
  const action = useRef<HTMLButtonElement>(null);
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

  function pick(text: string) {
    if (!multiple) setPicked([text]);
    else setPicked(picked.includes(text) ? picked.filter((other) => other !== text) : [...picked, text]);
  }

  function vote() {
    setHasVoted(true);
    setIsFresh(true);
    setView('results');
    onVote?.(picked);
  }

  function show(next: 'voting' | 'results') {
    if (hasVoted) onVote?.([]);
    setHasVoted(false);
    setIsFresh(false);
    setPicked([]);
    setView(next);
  }

  return (
    <div className={cn('my-1 w-full max-w-[472px] [&_code]:[white-space:inherit] min-w-[302px] overflow-hidden rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-4 text-[14px]/[18px]', className)}>
      <div className="mr-8 wrap-anywhere">
        <h4 className="text-[16px]/[20px] font-medium text-dc-text-strong"><MarkdownInline type="poll">{question}</MarkdownInline></h4>
        {!isClosed && !readOnly && <p className="mt-1 text-dc-text-muted">{multiple ? 'Select one or more answers' : 'Select one answer'}</p>}
      </div>
      <div
        className="mt-2 mb-4 grid auto-rows-fr gap-2"
        onKeyDown={(event) => {
          if (event.key === 'ArrowUp' || event.key === 'ArrowDown') moveFocus(event, 'input');
        }}
      >
        {answers.map((answer, index) => {
          const votes = counts[index] ?? 0;
          const isPicked = picked.includes(answerId(answer));
          if (view === 'voting' && readOnly) return <div key={answerId(answer)} className={ANSWER_CLASS}><AnswerText answer={answer} /></div>;
          if (view === 'voting') {
            return (
              <label
                key={answerId(answer)}
                className={cn(ANSWER_CLASS, 'cursor-pointer transition-[background-color,outline-color] duration-170 ease-[ease]', isPicked ? 'outline-dc-control-brand-foreground' : 'hover:outline-dc-border-strong', 'dc-focus-ring')}
              >
                <input
                  ref={index === 0 ? firstAnswer : undefined}
                  type={multiple ? 'checkbox' : 'radio'}
                  name={name}
                  checked={isPicked}
                  onClick={() => !multiple && isPicked && setPicked([])}
                  onChange={() => pick(answerId(answer))}
                  onKeyDown={(event) => {
                    if (event.key !== 'Enter') return;
                    event.preventDefault();
                    event.currentTarget.click();
                  }}
                  className="peer sr-only"
                />
                <AnswerText answer={answer} />
                <SelectionMark isSelected={isPicked} isMultiple={multiple} />
              </label>
            );
          }
          return (
            <AnswerResult
              key={answerId(answer)}
              answer={answer}
              votes={votes}
              percent={total === 0 ? 0 : Math.round((votes / total) * 100)}
              isOwn={hasVoted && isPicked}
              isWinner={isClosed && total > 0 && votes === mostVotes}
              isClosed={isClosed}
              isFresh={isFresh}
              onShowVoters={readOnly ? undefined : () => onShowVoters?.(answerId(answer))}
            />
          );
        })}
      </div>
      <div className="flex min-h-[38px] flex-wrap items-center gap-4 font-medium text-dc-text-strong">
        <div className="mr-auto whitespace-nowrap">
          {readOnly && !isClosed ? <span className="font-normal text-dc-text-muted">View original message to interact</span> : (
            <>
              {readOnly ? <span className="font-normal text-dc-text-muted">{totalLabel}</span> : <button type="button" className={TEXT_BUTTON_CLASS} onClick={() => onShowVoters?.()}>{totalLabel}</button>}
              <span className="font-normal text-dc-text-muted"><span className="mx-2">∙</span>{isClosed ? 'Poll closed' : remaining}</span>
            </>
          )}
        </div>
        {!readOnly && view === 'voting' && <button type="button" className={TEXT_BUTTON_CLASS} onClick={() => show('results')}>Show results</button>}
        {!readOnly && view === 'voting' && <Button variant="primary" size="sm" disabled={picked.length === 0} onClick={vote}>Vote</Button>}
        {!readOnly && view === 'results' && hasVoted && <Button ref={action} variant="secondary" size="sm" onClick={() => show('voting')}>Remove Vote</Button>}
        {!readOnly && view === 'results' && !hasVoted && <Button ref={action} variant="secondary" size="sm" onClick={() => show('voting')}>Go back to vote</Button>}
      </div>
    </div>
  );
}

const LIST_FORMAT = new Intl.ListFormat('en');

function voterList(userNames: readonly string[], votes: number): string {
  const others = votes - userNames.length;
  return LIST_FORMAT.format(others > 0 ? [...userNames, `${others} ${others === 1 ? 'other' : 'others'}`] : userNames);
}

const TEXT_BUTTON_CLASS = 'dc-focus-ring cursor-pointer rounded-[4px] hover:underline';
const ANSWER_CLASS = 'relative isolate flex min-h-[50px] items-center gap-2 overflow-hidden rounded-[8px] bg-dc-background-mod-muted px-4 py-2 outline outline-transparent';

function AnswerText({ answer }: { answer: PollAnswer }) {
  return (
    <>
      {answer.emoji && <Emoji value={answer.emoji} className="mr-0.5 size-6" />}
      <span className="mr-auto min-w-0 font-semibold wrap-anywhere"><MarkdownInline type="poll">{answer.text}</MarkdownInline></span>
    </>
  );
}

interface AnswerResultProps {
  answer: PollAnswer;
  votes: number;
  percent: number;
  isOwn: boolean;
  isWinner: boolean;
  isClosed: boolean;
  /** You just voted, so the bar grows. */
  isFresh: boolean;
  /** Without it, the number of votes is plain text. */
  onShowVoters: (() => void) | undefined;
}

function AnswerResult({ answer, votes, percent, isOwn, isWinner, isClosed, isFresh, onShowVoters }: AnswerResultProps) {
  const isOpenVote = isOwn && !isClosed;
  const label = `${votes.toLocaleString('en-US')} ${votes === 1 ? 'vote' : 'votes'}`;
  const voteButton = onShowVoters ? <button type="button" className={cn(TEXT_BUTTON_CLASS, 'text-dc-text-strong')} onClick={onShowVoters}>{label}</button> : <span>{label}</span>;
  return (
    <div className={cn(ANSWER_CLASS, isOpenVote && 'outline-dc-control-brand-foreground', isWinner && 'outline-dc-status-positive')}>
      <span
        className={cn('absolute inset-y-0 left-0 -z-10 bg-dc-background-mod-normal', isFresh && 'animate-dc-poll-bar', isOpenVote && 'bg-dc-background-brand/20', isWinner && 'bg-dc-polls-victor-fill')}
        style={{ width: `${percent}%` }}
      />
      <AnswerText answer={answer} />
      <span className="shrink-0 text-[12px]/[16px] font-semibold">
        {answer.userNames?.length ? (
          <Tooltip label={<span className="font-normal text-dc-text-muted">{voterList(answer.userNames.slice(0, 3), votes)}</span>}>
            {voteButton}
          </Tooltip>
        ) : voteButton}
      </span>
      <span className="shrink-0 text-[16px]/[20px] font-semibold">{percent}%</span>
      {isOwn && <span className="sr-only">You voted for this answer</span>}
      {isOwn && (
        <IconCircleCheck
          className={cn('shrink-0 text-dc-background-brand', isClosed && 'text-dc-text-strong [&>circle]:fill-dc-background-mod-muted', isWinner && 'text-[#008545] [&>circle]:fill-white')}
        />
      )}
    </div>
  );
}

function SelectionMark({ isSelected, isMultiple }: { isSelected: boolean; isMultiple: boolean }) {
  if (isMultiple) {
    return (
      <span className={cn('flex size-5 shrink-0 items-center justify-center rounded-[3px] border-2 border-dc-text', isSelected && 'border-0 bg-dc-background-brand text-white')}>
        {isSelected && <Icon name="checkmark-large" size={17} />}
      </span>
    );
  }
  return (
    <span className="m-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-dc-text">
      {isSelected && <span className="size-2.5 rounded-full bg-dc-control-brand-foreground" />}
    </span>
  );
}
