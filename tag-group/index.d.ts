import { type ComponentProps } from 'react';
import { type TagProps } from '../tag/index.js';
export interface TagGroupItem extends Pick<TagProps, 'icon' | 'emoji' | 'avatar' | 'image' | 'color' | 'disabled'> {
    /** What `onSelect` and `onRemove` get for this tag. Without it they get the label. Two tags with the same label need it. */
    readonly id?: string;
    /** The text of the tag. */
    readonly label: string;
}
export interface TagGroupProps extends Omit<ComponentProps<'div'>, 'onSelect' | 'children'> {
    /** The tags, in the order they are drawn. */
    tags: readonly TagGroupItem[];
    /** The height of all tags: 24, 30 or 40 pixels. Without it they are 40 pixels. */
    size?: TagProps['size'];
    /** `filter` gives all tags round ends. */
    variant?: TagProps['variant'];
    /** The ids of the selected tags. Change them yourself in `onSelect`. It also makes the tags selectable. */
    value?: string | readonly string[];
    /** The ids of the tags that are selected at first, when you do not set `value`. It also makes the tags selectable. */
    defaultValue?: string | readonly string[];
    /** Lets people select more than one tag. It also makes the tags selectable. */
    multiple?: boolean;
    /** Dims all tags. They cannot be selected or removed. */
    disabled?: boolean;
    /** Called with the ids of all selected tags after each change. It also makes the tags selectable. */
    onSelect?: (ids: readonly string[]) => void;
    /** Shows a remove button on every tag. A removed tag disappears by itself, and comes back when you take it out of `tags` and add it again. */
    removable?: boolean;
    /** Called once for each removed tag, with its id. It needs `removable`. */
    onRemove?: (id: string) => void;
}
export declare function TagGroup({ tags, size, variant, value, defaultValue, multiple, disabled, onSelect, removable, onRemove, className, onFocus, onKeyDown, ref, ...props }: TagGroupProps): import("react").JSX.Element;
