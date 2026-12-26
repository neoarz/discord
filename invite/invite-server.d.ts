import { type ServerBadgeProps } from '../server-badge/index.js';
export interface InviteServer {
    /** The sign after the name, for a server that Discord checked or that is open to a community. */
    badge?: ServerBadgeProps['type'];
    /** The boosts of the server. Without a `badge`, they draw a gray star with a gem after the name. With one, they go into its tooltip. */
    boosts?: {
        /** The boost level. 0 is a server with boosts that has no level yet. */
        readonly level: 0 | 1 | 2 | 3;
        /** How many boosts the server has. */
        readonly count: number;
    };
}
export declare function InviteServerBadge({ badge, boosts }: InviteServer): import("react").JSX.Element | null;
export interface InviteGame {
    /** The name of the game, in its tooltip. */
    readonly name: string;
    /** The URL of its icon. */
    readonly iconUrl: string;
    /** Puts a flame on the icon, because many people play it right now. */
    readonly popular?: boolean;
}
export declare function InviteGames({ games }: {
    games: readonly InviteGame[];
}): import("react").JSX.Element | null;
