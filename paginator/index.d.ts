import { type ComponentProps } from 'react';
export interface PaginatorProps extends Omit<ComponentProps<'nav'>, 'onSelect' | 'children'> {
    /** The number of pages. With one page or none, nothing is drawn. */
    pageCount: number;
    /** The open page, counted from 1. Change it yourself in `onSelect`. */
    page?: number;
    /** The page that is open at first, counted from 1, when you do not set `page`. */
    defaultPage?: number;
    /** The most page numbers and gaps in the row, at least 5. The rest is hidden behind the gaps. */
    maxVisible?: number;
    /** Leaves out the last page number after the gap at the end. */
    openEnded?: boolean;
    /** Draws the gaps as dots without a button to jump to another page. */
    disableJump?: boolean;
    /** Called with the new page, counted from 1. */
    onSelect?: (page: number) => void;
}
export declare function Paginator({ pageCount, page, defaultPage, maxVisible, openEnded, disableJump, onSelect, className, ...props }: PaginatorProps): import("react").JSX.Element | null;
