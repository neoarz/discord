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
export declare function Poll({ question, answers, defaultState, remaining, multiple, readOnly, onVote, onShowVoters, className }: PollProps): import("react").JSX.Element;
