export declare function tickInterval(target: number): number;
/** Discord counts up to 60 seconds, 60 minutes, 22 hours, 26 days and 11 months before the next word. */
export declare function relative(target: number): string;
export declare function isTimestamp(seconds: number): boolean;
export declare function formatTimestamp(seconds: number, format?: string, timeZone?: string): {
    readonly time: string;
    readonly date: string;
    readonly relativeTo?: number;
} | null;
