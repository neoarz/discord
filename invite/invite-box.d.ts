import type { ReactNode } from 'react';
export declare function InviteBox({ title, splash, strong, className, children }: {
    title?: string;
    splash?: string;
    strong?: boolean;
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element;
/** The title and picture are separate targets on an invite you have already joined. */
export declare function InviteTarget({ onClick, label, children }: {
    onClick?: () => void;
    label?: string;
    children: ReactNode;
}): string | number | bigint | boolean | import("react").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;
export declare function InviteText({ title, titleClass, children }: {
    title: ReactNode;
    titleClass?: string;
    children?: ReactNode;
}): import("react").JSX.Element;
