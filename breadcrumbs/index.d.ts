import type { ComponentProps } from 'react';
export interface BreadcrumbsItem {
    /** The name of the page. Give every item a different one. */
    readonly label: string;
    /** Makes the name a button, and is called by a click on it. */
    readonly onClick?: () => void;
}
export interface BreadcrumbsProps extends Omit<ComponentProps<'nav'>, 'children'> {
    /** The pages from the first to the last, with an arrow between them. */
    items: readonly BreadcrumbsItem[];
    /** The position of the open page, counted from 0. It is drawn brighter. Without it, that is the last item. */
    selected?: number;
}
export declare function Breadcrumbs({ items, selected, className, ...props }: BreadcrumbsProps): import("react").JSX.Element;
