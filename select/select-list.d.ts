import { type ReactNode, type RefObject } from 'react';
import { type IconName } from '../icon/index.js';
export interface SelectOption {
    /** What `onChange` gets for this option. Without it, that is the label. Two options with the same label need it. */
    readonly value?: string;
    /** The text of the option. */
    readonly label: string;
    /** Smaller text under the label. It is shown in the list, not in the box. */
    readonly description?: string;
    /** An icon before the label. Set only one of `icon`, `emoji`, `avatar` and `image`. */
    readonly icon?: IconName;
    /** An emoji before the label, or the URL of a custom one. */
    readonly emoji?: string;
    /** The URL of a round picture before the label. */
    readonly avatar?: string;
    /** The URL of a picture before the label that is not cut round. */
    readonly image?: string;
    /** The category of a channel, in small text after its name. Of the other extras, only `icon` is then drawn, smaller and paler. */
    readonly category?: string;
    /** Short text or a [Badge](/components/badge) at the end of the row. */
    readonly trailing?: ReactNode;
    /** The heading above this option. Keep options of the same group next to each other. */
    readonly group?: string;
    /** Dims the option. It cannot be selected. */
    readonly disabled?: boolean;
}
export declare function selectValue({ value, label }: SelectOption): string;
export declare function useSelectPopover(ref: RefObject<HTMLElement | null>, anchor: RefObject<HTMLElement | null> | undefined, content?: unknown, matchWidth?: boolean, gap?: number): void;
export interface SelectListProps {
    /** The id of the list. Each option gets it with its position, such as `id-0`. */
    id: string;
    /** The choices to draw. An empty list shows `emptyText`. */
    options: readonly SelectOption[];
    /** The values of the options with a check mark. */
    selected: readonly string[];
    /** The position of the option the keyboard is on, counted from 0. It is highlighted and scrolled into view. */
    activeIndex: number | null;
    /** Use -1 when another field handles the keyboard for this list. */
    tabIndex?: number;
    /** The mouse was used last, so only the option under it is highlighted. */
    usesMouse?: boolean;
    /** Draws a checkbox on every option, in place of a check mark on the selected one. */
    multiple?: boolean;
    /** How many options fit before the list scrolls. */
    maxVisible?: number;
    /** The text when there are no options. */
    emptyText?: string;
    /** Shows moving dots in place of the options. */
    loading?: boolean;
    /** The element the list hangs from. Without it, the list is drawn where it stands. */
    anchor?: RefObject<HTMLElement | null>;
    /** Called with the option someone clicks. */
    onPick: (option: SelectOption) => void;
}
export declare function SelectList({ id, options, selected, activeIndex: active, tabIndex, usesMouse, multiple, maxVisible, emptyText, loading, anchor, onPick }: SelectListProps): import("react").JSX.Element;
export interface SelectOptionContentProps {
    /** The option whose label and pictures are drawn. */
    option: SelectOption;
    /** Set it to `false` to leave out the description, as in the box. */
    showDescription?: boolean;
    /** Classes for the outer element. */
    className?: string;
}
export declare function SelectOptionContent({ option: { label, category, description, icon, emoji, avatar, image, trailing }, showDescription, className }: SelectOptionContentProps): import("react").JSX.Element;
export interface SelectBoxProps {
    /** The box, to hang the list from. */
    ref: RefObject<HTMLDivElement | null>;
    /** Turns the arrow around and draws the box as active. */
    isOpen: boolean;
    /** Dims the box and its arrow button. */
    disabled?: boolean;
    /** Draws a paler border and hides the clear button. The arrow button does nothing. */
    readOnly?: boolean;
    /** Draws the box in red. */
    invalid?: boolean;
    /** Draws the arrow at the end. */
    showArrow?: boolean;
    /** Called by the clear button, shown only when this is set. */
    onClear?: () => void;
    /** Called by the arrow button. */
    onToggle: () => void;
    /** The selection, before the clear button and the arrow. */
    children: ReactNode;
}
export declare function SelectBox({ ref, isOpen, disabled, readOnly, invalid, showArrow, onClear, onToggle, children }: SelectBoxProps): import("react").JSX.Element;
export declare function nextOption(key: string, index: number | null, count: number): number | null;
