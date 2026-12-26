import { type ComponentProps, type ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
export interface MessageSearchFilter {
    /** The word before the colon, such as `from`, `in`, `has` or `before`. */
    readonly name: string;
    /** The text after the colon. Leave it out while the person still has to choose one. */
    readonly answer?: string;
    /** A small round picture before the answer. Only the `filter` of a MessageSearchItem shows it. */
    readonly avatar?: string;
    /** The small icon of a channel before the answer, such as `text`. Only the `filter` of a MessageSearchItem shows it. */
    readonly icon?: IconName;
}
export interface MessageSearchProps extends Omit<ComponentProps<'input'>, 'size' | 'value' | 'type'> {
    /** The filters already chosen, as pills before the text. */
    filters?: readonly MessageSearchFilter[];
    /** Called by the cross, which already empties the text. Empty your `filters` here. */
    onClear?: () => void;
    /** A MessageSearchPopout, drawn under the box for as long as you pass it. */
    children?: ReactNode;
}
export declare function MessageSearch({ filters, placeholder, defaultValue, className, onChange, onClear, children, ...props }: MessageSearchProps): import("react").JSX.Element;
/** The suggestions. Children are MessageSearchGroups. */
export declare function MessageSearchPopout({ className, ...props }: ComponentProps<'div'>): import("react").JSX.Element;
export interface MessageSearchGroupProps {
    /** The small heading, such as `Filters`, `From User` or `History`. */
    label?: string;
    /** Called by the trash can beside the label, for the search history. It is shown only when this and `label` are set. */
    onClear?: () => void;
    /** The MessageSearchItems of the group. */
    children: ReactNode;
}
export declare function MessageSearchGroup({ label, onClear, children }: MessageSearchGroupProps): import("react").JSX.Element;
export interface MessageSearchItemProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** An icon at the start of the row. */
    icon?: IconName;
    /** The URL of a round picture at the start of the row, for a person. */
    avatar?: string;
    /** The main text: what a filter does, the name of a person, or an earlier search. */
    label?: string;
    /** The line under the label. A filter is written as `from: user`. With an `avatar` it is the username, after the label. */
    subtext?: string | MessageSearchFilter;
    /** A filter of an earlier search, as a pill before the label. */
    filter?: MessageSearchFilter;
    /** Keeps the background on, for the row the arrow keys are on. */
    selected?: boolean;
}
export declare function MessageSearchItem({ icon, avatar, label, subtext, filter, selected, className, ...props }: MessageSearchItemProps): import("react").JSX.Element;
