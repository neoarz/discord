import type { ComponentProps, ReactNode } from 'react';
export interface UploadAreaProps extends Omit<ComponentProps<'div'>, 'title' | 'children'> {
    /** Where the file goes, such as `#general` or `@neo`. */
    destination?: string;
    /** Says "Insta Upload Mode!" in place of the destination, as while Shift is held. */
    instant?: boolean;
    /** The large line, for another text such as `Upload to thread`. */
    title?: ReactNode;
    /** The small text below it. */
    description?: ReactNode;
}
export declare function UploadArea({ destination, instant, title, description, className, ...props }: UploadAreaProps): import("react").JSX.Element;
