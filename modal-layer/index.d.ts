import { type ReactNode } from 'react';
export interface ModalLayerProps {
    /** Whether the window is shown. It always needs a value, because the layer does not open or close by itself. */
    open: boolean;
    /** Called for Escape and for a click that starts and ends outside the window. Set `open` to `false` here, or the window stays. */
    onClose: () => void;
    /** Opens and closes without the zoom, as the quick switcher does. */
    instant?: boolean;
    /** The accessible name of the dialog. Without it, the layer takes the title of its child. */
    'aria-label'?: string;
    /** Classes for the dark layer. */
    className?: string;
    /** The window. It is in the page only while the layer is open. */
    children: ReactNode;
}
export declare function ModalLayer({ open, onClose, instant, className, children, 'aria-label': label }: ModalLayerProps): import("react").JSX.Element;
