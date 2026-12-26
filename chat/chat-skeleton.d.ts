export interface ChatSkeletonProps {
    /** How many people seem to have written. Every second group has a picture below its lines. */
    groupCount?: number;
    /** Draws lines without pictures of people, for compact messages. */
    compact?: boolean;
    /** Classes for the outer box. */
    className?: string;
}
export declare function ChatSkeleton({ groupCount, compact, className }: ChatSkeletonProps): import("react").JSX.Element;
