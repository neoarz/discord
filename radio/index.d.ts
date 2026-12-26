import type { ComponentProps } from 'react';
import { type IconName } from '../icon/index.js';
export interface RadioProps extends Omit<ComponentProps<'input'>, 'type'> {
    /** A 20 pixel icon before the label. */
    icon?: IconName;
    /** Smaller text under the label. */
    description?: string;
}
/** A native radio button: give a group the same `name`. Children are the label. */
export declare function Radio({ icon, description, children, className, ...props }: RadioProps): import("react").JSX.Element;
