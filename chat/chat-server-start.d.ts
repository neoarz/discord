declare const STEPS: {
    readonly invite: "Invite your friends";
    readonly personalize: "Personalize your server with an icon";
    readonly message: "Send your first message";
    readonly download: "Download the Discord App";
    readonly app: "Add your first app";
    readonly boost: "Unlock perks for everyone with Boosts";
};
declare const SENTENCES: {
    readonly owner: "This is your brand new, shiny server.";
    readonly member: "This is a brand new, shiny server.";
    readonly old: "This is the beginning of this server.";
};
export type ChatServerStep = keyof typeof STEPS;
export interface ChatServerStartProps {
    /** The name of the server, in the large heading. */
    serverName: string;
    /** The first sentence: for the `owner` of a new server, for a `member` of one, or for an `old` server. */
    type?: keyof typeof SENTENCES;
    /** What is left to do, from top to bottom. Without steps there are only the heading and the sentence. */
    steps?: readonly ChatServerStep[];
    /** The steps that are done. They get a green check in place of the arrow. */
    completed?: readonly ChatServerStep[];
    /** Called with the step that was clicked, or with `guide` for the link in the sentence. */
    onStepClick?: (step: ChatServerStep | 'guide') => void;
    /** Classes for the outer box. */
    className?: string;
}
/** The first thing in the first channel of a new server. Use it in place of a ChatStart. */
export declare function ChatServerStart({ serverName, type, steps, completed, onStepClick, className }: ChatServerStartProps): import("react").JSX.Element;
export {};
