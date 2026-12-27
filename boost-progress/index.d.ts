import { type ComponentProps, type ReactNode } from 'react';
import { type User } from '../avatar/index.js';
import { type IconName } from '../icon/index.js';
export interface BoostProgressProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The Boosts applied to this goal. */
    boostCount: number;
    /** Total Boosts, including those spent elsewhere. Controls the celebration beside the title. */
    totalBoostCount?: number;
    /** The Boosts that fill the bar. When they are reached, the bar shows a party emoji and only `boostCount`. */
    goal: number;
    /** Draw the hover state, for screenshots. */
    hovered?: boolean;
}
export declare function BoostProgress({ boostCount, totalBoostCount, goal, hovered, className, ...props }: BoostProgressProps): import("react").JSX.Element;
declare const LEVELS: {
    readonly 1: {
        readonly icon: "boost-gem-outline";
        readonly boosts: 2;
    };
    readonly 2: {
        readonly icon: "boost-gem";
        readonly boosts: 7;
    };
    readonly 3: {
        readonly icon: "boost-tier3";
        readonly boosts: 14;
    };
};
declare const LEVEL_STATES: {
    readonly locked: {
        readonly line: "bg-dc-background-mod-strong";
        readonly marker: "bg-dc-background-mod-strong";
    };
    readonly reached: {
        readonly line: "bg-dc-guild-boosting-pink";
        readonly marker: "bg-dc-guild-boosting-pink";
    };
    readonly current: {
        readonly line: "bg-dc-background-mod-strong";
        readonly marker: "bg-dc-guild-boosting-pink";
    };
};
export interface BoostProgressLevelsProps extends ComponentProps<'ol'> {
    /** Boosts applied to levels. Fills the first segment and sets the progress in each tooltip. */
    boostCount?: number;
    /** People who boosted the server. Pass an empty list to show the invitation to boost. */
    users?: readonly User[];
    /** Total people if only some of their pictures are available. */
    userCount?: number;
}
export declare function BoostProgressLevels({ boostCount, users, userCount, className, children, ...props }: BoostProgressLevelsProps): import("react").JSX.Element;
export interface BoostProgressLevelProps {
    /** Sets the title, the gem, and the 2, 7 or 14 Boosts a locked level shows. */
    level: keyof typeof LEVELS;
    /** `current` is the highest level the server has reached, `reached` is one below it, and `locked` one above it. */
    state?: keyof typeof LEVEL_STATES;
    /** How far the line to the next level is filled, from 0 to 1. Only the `current` level shows it. */
    progress?: number;
    /** Content at the right of the title, in place of the number of Boosts or the word Unlocked, such as a button. */
    action?: ReactNode;
    /** BoostProgressPerks. Without them, only the bar with the title is drawn. */
    children?: ReactNode;
}
export declare function BoostProgressLevel({ level, state, progress, action, children }: BoostProgressLevelProps): import("react").JSX.Element;
export interface BoostProgressPerkProps {
    /** The icon before the text. */
    icon: IconName;
    /** The bold line. */
    title: string;
    /** The gray text under the title. */
    description?: string;
    /** Adds the New badge after the title. */
    new?: boolean;
}
export declare function BoostProgressPerk({ icon, title, description, new: isNew }: BoostProgressPerkProps): import("react").JSX.Element;
export {};
