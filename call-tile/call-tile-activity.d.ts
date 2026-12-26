import type { User } from '../avatar/index.js';
import { type CallTileFrameProps } from './call-tile-frame.js';
export interface CallTileActivityProps extends Omit<CallTileFrameProps, 'size' | 'onOptions'> {
    /** The name of the activity. */
    name: string;
    /** The URL of the picture of the activity, as wide as the tile. */
    image: string;
    /** The people in it. Four pictures are drawn at most, and the first name. */
    users: readonly User[];
    /** Called by the button "Join Activity". It is shown only when this is set. */
    onJoin?: () => void;
}
export declare function CallTileActivity({ name, image, users, onJoin, ...props }: CallTileActivityProps): import("react").JSX.Element;
