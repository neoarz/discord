import { type ComponentProps } from 'react';
import { type ClipHeaderProps } from '../clip/index.js';
/** The row above the text. Pass it to `attachments` of a ChatBox. */
export declare function UploadPreviewList({ className, ...props }: ComponentProps<'ul'>): import("react").JSX.Element;
export interface UploadPreviewProps extends Omit<ComponentProps<'li'>, 'children'> {
    /** The file name with its extension. The extension chooses the icon, and `mp4`, `webm` or `mov` make it a video. */
    name: string;
    /** The URL of a picture or video to show. Leave it out for other files, which show an icon. */
    src?: string;
    /** The description of the picture. It adds an Alt label in the corner. */
    alt?: string;
    /** Blurs the picture under the word Spoiler. A file with only an icon gets a small label. */
    spoiler?: boolean;
    /** Says Processing in place of the picture, while Discord makes the file smaller. */
    processing?: boolean;
    /** `sm` is 80 pixels including its border, for the pictures of a new forum post. It has no name, and its buttons show while you point at it. */
    size?: 'sm' | 'md';
    /** Makes the file a clip: its title, game and people lie over the video, and the title stands in place of the file name. */
    clip?: Pick<ClipHeaderProps, 'title' | 'gameName' | 'gameIcon' | 'date' | 'users'>;
    /** The option of a command the file belongs to, before the file name. It leaves only the remove button. */
    optionName?: string;
    /** Called by the eye button with the new value for `spoiler`. */
    onSpoilerChange?: (spoiler: boolean) => void;
    /** Open a picture after it has been revealed. */
    onOpen?: () => void;
    /** Called by the pencil button. */
    onEdit?: () => void;
    /** Called by the trash button. */
    onRemove?: () => void;
}
export declare function UploadPreview({ name, src, alt, spoiler, processing, size, clip, optionName, className, onSpoilerChange, onOpen, onEdit, onRemove, ...props }: UploadPreviewProps): import("react").JSX.Element;
export interface UploadPreviewDropProps extends Omit<ComponentProps<'li'>, 'children'> {
    /** The name of the option, in the top right corner. */
    optionName: string;
    /** The kinds of files that fit, such as `image or video`. It becomes part of the sentence. */
    fileTypes?: string;
    /** Makes the dashed edge and the name blue, while a file is dragged over it. */
    selected?: boolean;
    /** Called when you click the square. Open the file dialog yourself. */
    onBrowse?: () => void;
}
export declare function UploadPreviewDrop({ optionName, fileTypes, selected, className, onBrowse, ...props }: UploadPreviewDropProps): import("react").JSX.Element;
