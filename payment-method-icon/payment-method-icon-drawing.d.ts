declare const CARD_COLORS: {
    readonly 'gift-card': "#5865F2";
    readonly pix: "#F3F3F4";
    readonly ideal: "#FFF48D";
};
export type PaymentCardDrawingType = keyof typeof CARD_COLORS;
export declare function PaymentCardDrawing({ type, className }: {
    type: PaymentCardDrawingType;
    className?: string;
}): import("react").JSX.Element;
export {};
