export declare function languageName(language: string): string;
/** Colored HTML, or null when Discord does not know the language. */
export declare function highlight(code: string, language: string): Promise<string | null>;
export declare const isColored: (code: string) => boolean;
