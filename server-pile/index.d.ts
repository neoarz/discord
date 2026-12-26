import type { ComponentProps } from 'react';
declare const SIZES: {
    readonly 16: {
        readonly overlap: 3;
        readonly more: "text-[10px]/[12px] font-semibold";
    };
    readonly 20: {
        readonly overlap: 4;
        readonly more: "text-[10px]/[12px] font-semibold";
    };
    readonly 24: {
        readonly overlap: 5;
        readonly more: "text-[12px]/[16px] font-medium";
    };
};
export interface ServerPileServer {
    /** The name of the server, shown in a tooltip. Every server needs a different one. */
    readonly name: string;
    /** The URL of its picture. Without it, its initials are drawn. */
    readonly image?: string;
}
export interface ServerPileProps extends Omit<ComponentProps<'span'>, 'children' | 'onSelect'> {
    /** The servers, first to last. */
    servers: readonly ServerPileServer[];
    /** The most icons to draw, including the one with the number. */
    max?: number;
    /** The height of each icon in pixels. */
    size?: keyof typeof SIZES;
    /** Set it to `false` to leave out the number when there are more servers than `max`. */
    showCount?: boolean;
    /** Set it to `false` for icons without a tooltip. */
    showNames?: boolean;
    /** Makes the icons and the number buttons. Called with the server you click, or with nothing for the number. */
    onSelect?: (server?: ServerPileServer) => void;
    /** The tooltip of the number, such as the names of the other servers. */
    countLabel?: string;
}
export declare function ServerPile({ servers, max, size, showCount, showNames, onSelect, countLabel, className, ...props }: ServerPileProps): import("react").JSX.Element;
export {};
