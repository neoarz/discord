import type { KeyboardEvent } from 'react';
export declare const PICKER_PULSE = "after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:border-[3px] after:border-dc-yellow-300 after:opacity-0 motion-safe:after:animate-[dc-picker-ripple_250ms_ease-out]";
export declare function pickerSectionInView(list: HTMLElement, offset: number): string | null | undefined;
export declare function pickerCellId(listId: string, section: string, name?: string): string;
export declare function pickerGridTarget(event: KeyboardEvent, list: HTMLElement | null): HTMLButtonElement | undefined;
