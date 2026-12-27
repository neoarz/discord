import { type ComponentProps, type ReactNode } from 'react';
export interface IncomingCallProps extends Omit<ComponentProps<'div'>, 'children'> {
    /** The person or group that calls. For a call in a server, the channel. */
    name: string;
    /** The round picture. Without one, the initials of `serverName` or `name` are drawn. */
    avatar?: string;
    /** The server of the channel, written after the name. Leave it out for a call in direct messages. */
    serverName?: string;
    /** Set it to false when there is no camera. It hides the camera button and the preview button that `video` adds. */
    cameraAvailable?: boolean;
    /** Whether you may stream in this channel. When false you can still preview your camera. */
    canStream?: boolean;
    /** A ContextMenu to choose a camera, opened by an arrow beside the camera button. */
    cameraMenu?: ReactNode;
    /** Says that it is a video call, and adds a button to join with your camera and one to preview it. */
    video?: boolean;
    /** The URL of a picture of what your camera shows. The window gets wide and dark, with the picture behind everything. */
    preview?: string;
    /** Called by the red button, and by the Escape key anywhere on the page. */
    onDismiss?: () => void;
    /** Called by the green phone button, which joins without your camera. */
    onJoin?: () => void;
    /** Called by the green camera button, shown with `video`. */
    onJoinWithVideo?: () => void;
    /** Called by the button "Preview my camera". Set `preview` in it. */
    onPreview?: () => void;
}
export declare function IncomingCall({ name, avatar, serverName, cameraAvailable, canStream, cameraMenu, video, preview, onDismiss, onJoin, onJoinWithVideo, onPreview, className, ...props }: IncomingCallProps): import("react").JSX.Element;
