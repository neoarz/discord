/** The main color of a picture. While it loads there is none, and one from another site that forbids reading gives none. */
export declare function useAvatarColor(url: string, isNeeded: boolean): {
    color: string | undefined;
    isPending: boolean;
};
