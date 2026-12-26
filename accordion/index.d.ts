import { type ComponentProps, type ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
export interface AccordionProps extends Omit<ComponentProps<'div'>, 'title' | 'onToggle'> {
    /** The line that is always shown. The whole row opens and closes the content. */
    title: ReactNode;
    /** A smaller line under the title. */
    description?: ReactNode;
    /** A small tile with an icon before the title. */
    icon?: IconName;
    /** A control at the end of the row, such as a [Switch](/components/switch). A click on it does not open the content. */
    trailing?: ReactNode;
    /** `filled` is a gray row with an arrow, `card` a box with a border and no arrow. */
    variant?: 'filled' | 'card';
    /** Whether the content is shown. Change it yourself in `onToggle`. */
    open?: boolean;
    /** Shows the content at first, when you do not set `open`. */
    defaultOpen?: boolean;
    /** Called with the new state when someone clicks the row. */
    onToggle?: (open: boolean) => void;
}
export declare function Accordion({ title, description, icon, trailing, variant, open, defaultOpen, onToggle, className, children, ...props }: AccordionProps): import("react").JSX.Element;
