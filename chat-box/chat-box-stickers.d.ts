export interface ChatBoxStickersProps {
    /** The stickers to send. Discord allows only one at a time. */
    stickers: ChatBoxSticker[];
    /** Called by the cross of a sticker with its name. */
    onRemove?: (name: string) => void;
}
export interface ChatBoxSticker {
    /** The name in the tooltip. */
    name: string;
    /** The URL of the picture. */
    src: string;
}
/** The stickers you chose while there was already text in the box. Pass them to `attachments`. */
export declare function ChatBoxStickers({ stickers, onRemove }: ChatBoxStickersProps): import("react").JSX.Element;
