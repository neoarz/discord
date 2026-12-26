export type StackedIconsShape = 'rounded' | 'squircle';
export interface StackedIconsProps {
    /** One or two image URLs: the one in front at the right, then the smaller, faded one behind it. */
    images: readonly [front: string, back?: string];
    /** `rounded` has corners of 12 pixels, for apps. `squircle` is the shape of server icons. Give two for a different shape in front and behind. */
    shape?: StackedIconsShape | readonly [front: StackedIconsShape, back: StackedIconsShape];
    /** Classes for the box around both pictures, 56 pixels wide. */
    className?: string;
}
export declare function StackedIcons({ images: [front, back], shape, className }: StackedIconsProps): import("react").JSX.Element;
