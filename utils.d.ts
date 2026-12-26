import { type ClassValue } from 'clsx';
export declare function cn(...inputs: ClassValue[]): string;
export declare function isImageUrl(value: string): boolean;
interface ListKeyEvent {
    readonly key: string;
    readonly currentTarget: Element;
    preventDefault(): void;
}
export declare function moveFocus(event: ListKeyEvent, selector: string): void;
/** Discord uses a white ring on saturated backgrounds. The button's own fill sits inside the ring. */
export declare function setFocusRing(target: HTMLElement): void;
export {};
