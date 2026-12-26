export interface MessagePublishHintProps {
    /** Called by Publish, by the close button, and by "Don't show again". */
    onAction?: (action: 'publish' | 'dismiss' | 'never') => void;
}
export declare function MessagePublishHint({ onAction }: MessagePublishHintProps): import("react").JSX.Element;
