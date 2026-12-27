import type { ComponentProps } from 'react';
import { type IconName } from '../icon/index.js';
declare const SIZES: {
    readonly xs: {
        readonly text: "text-[12px]/[16px]";
        readonly icon: 12;
        readonly emoji: "size-3.5";
        readonly activity: "min-w-3";
    };
    readonly sm: {
        readonly text: "text-[14px]/[18px]";
        readonly icon: 14;
        readonly emoji: "size-4";
        readonly activity: "min-w-3.5";
    };
};
export interface ActivityLineProps extends Omit<ComponentProps<'div'>, 'children'> {
    /** What the person is doing, such as "Minecraft". At size `xs` with a `text`, only its icon is drawn. */
    activity?: string;
    /** The green icon before the activity. Use `null` for an app, whose line has none. */
    activityIcon?: IconName | null;
    /** The tooltip of the activity, such as "Playing Minecraft". Without it, an activity that is only an icon shows `activity`. */
    activityTooltip?: string;
    /** How many activities there are in total. From two on, it adds a number such as "+1". */
    activityCount?: number;
    /** The status that the person wrote, after the activity. */
    text?: string;
    /** The emoji of the status, before `text`: a Unicode emoji or an image URL. */
    emoji?: string;
    /** Draws the Quests icon at the end of the line. */
    quest?: boolean;
    /** The text size: 12 or 14 pixels. */
    size?: keyof typeof SIZES;
}
export declare function ActivityLine({ activity, activityIcon, activityTooltip, activityCount, text, emoji, quest, size, className, ...props }: ActivityLineProps): import("react").JSX.Element;
export {};
