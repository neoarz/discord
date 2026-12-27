export declare const NAMEPLATE_COLORS: {
    readonly crimson: readonly ["#900007", "#e7040f"];
    readonly berry: readonly ["#893a99", "#b11fcf"];
    readonly sky: readonly ["#0080b7", "#56ccff"];
    readonly teal: readonly ["#086460", "#7deed7"];
    readonly forest: readonly ["#2d5401", "#6aa624"];
    readonly 'bubble-gum': readonly ["#dc3e97", "#f957b3"];
    readonly violet: readonly ["#730bc8", "#972fed"];
    readonly cobalt: readonly ["#0131c2", "#4278ff"];
    readonly clover: readonly ["#047b20", "#63cd5a"];
    readonly lemon: readonly ["#f6cd12", "#fed400"];
    readonly white: readonly ["#ffffff", "#ffffff"];
    readonly black: readonly ["#000000", "#000000"];
};
export interface NameplateProps {
    /** The color behind the artwork. It has a different shade in the light theme. */
    color?: keyof typeof NAMEPLATE_COLORS;
    /** The URL of the artwork, which is as tall as the row and stands at its right end. */
    image?: string;
    /** The moving version of `image`. It plays while hovered or selected, unless motion is reduced. */
    movingImage?: string;
    /** Where it is: in the member list, the direct messages, a profile, the user panel, or a small square that previews it. The first two leave the left side clear for the name, the others are colored all over. */
    type?: 'list' | 'direct-message' | 'profile' | 'account' | 'preview';
    /** The width of the name in pixels. The artwork fades under it. Only for `list` and `direct-message`. */
    nameWidth?: number;
    /** Draws stronger colors, for the open row. Only for `list` and `direct-message`. */
    selected?: boolean;
    /** Draws it as if the pointer is over the row. Set it from the row that handles the pointer. */
    hovered?: boolean;
    /** Classes for the nameplate, such as `hidden` until you point at the row. */
    className?: string;
}
/** Fills the row it is in, which must be `relative` and `isolate`. */
export declare function Nameplate({ color, image, movingImage, type, nameWidth, selected, hovered, className }: NameplateProps): import("react").JSX.Element;
