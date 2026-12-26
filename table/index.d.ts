import type { ComponentProps } from 'react';
export declare function Table({ className, ...props }: ComponentProps<'table'>): import("react").JSX.Element;
export interface TableHeadingProps extends ComponentProps<'th'> {
    /** Colors the heading, for the column the rows are sorted by. Sort the rows yourself. */
    sorted?: 'ascending' | 'descending';
    /** Makes the heading a button with a filter icon. */
    filterable?: boolean;
    /** Makes the text stronger and the filter icon blue, while this column hides some rows. */
    filtered?: boolean;
    /** Called when someone clicks the heading. It needs `filterable`. */
    onFilter?: () => void;
}
export declare function TableHeading({ sorted, filterable, filtered, onFilter, className, children, ...props }: TableHeadingProps): import("react").JSX.Element;
export declare function TableHead({ className, children, ...props }: ComponentProps<'thead'>): import("react").JSX.Element;
export interface TableRowProps extends ComponentProps<'tr'> {
    /** Colors the row as selected. Its checkbox is yours to check. */
    selected?: boolean;
    /** Highlights the row while its details are open beside the table. It wins over `selected`. */
    open?: boolean;
    /** Blurs the row and moves a shimmer over it until its data is up to date. */
    loading?: boolean;
    /** Draws the row as if the pointer is over it, for screenshots. */
    hovered?: boolean;
}
export declare function TableRow({ selected, open, loading, hovered, className, ...props }: TableRowProps): import("react").JSX.Element;
export interface TableCellProps extends ComponentProps<'td'> {
    /** Space of 4 pixels around the content, in place of 8. */
    compact?: boolean;
}
export declare function TableCell({ compact, className, ...props }: TableCellProps): import("react").JSX.Element;
