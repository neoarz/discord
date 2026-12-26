import { type RefObject } from 'react';
/** Opens a list in the top layer below its field, or above it when there is too little room. The top layer is never clipped by a form that scrolls. */
export declare function useAppSelectPopover(fieldRef: RefObject<HTMLElement | null>, listRef: RefObject<HTMLElement | null>, isShown: boolean): void;
