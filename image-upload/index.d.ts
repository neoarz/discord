import { type ComponentProps } from 'react';
export interface ImageUploadProps extends Omit<ComponentProps<'input'>, 'name' | 'type' | 'value' | 'defaultValue' | 'width' | 'height' | 'onSelect'> {
    /** The accessible name. It is not drawn. */
    label?: string;
    /** A name, such as the one of a server. Its first letters stand in the box until there is a picture. */
    name?: string;
    /** Text over the box while you point at it, such as `Change Avatar`. */
    hint?: string;
    /** The URL of the picture. A picture someone chooses replaces it, until you set another URL. */
    image?: string;
    /** `square` is a box with equal sides. `banner` is as wide as its place, with a gradient until there is a picture. */
    variant?: 'square' | 'banner';
    /** Its height in pixels, and the width of a square. Without it, a square is 138 pixels and a banner 180. */
    size?: number;
    /** Writes the smallest size, 128 by 128 pixels, under the box until there is a picture. */
    showMinimumSize?: boolean;
    /** Shows a Remove button under the picture, while there is one. */
    removable?: boolean;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** Called with the file someone chooses. The picture is shown right away. */
    onSelect?: (file: File) => void;
    /** Called when someone removes the picture. It needs `removable`. */
    onRemove?: () => void;
}
export declare function ImageUpload({ label, name, hint, image, variant, size, showMinimumSize, removable, hovered, disabled, onSelect, onRemove, onChange, className, ...props }: ImageUploadProps): import("react").JSX.Element;
