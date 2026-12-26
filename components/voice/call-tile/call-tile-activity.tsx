import type { User } from '#components/avatar';
import { AvatarPile } from '#components/avatar-pile';
import { Button } from '#components/button';
import { CallTileFrame, type CallTileFrameProps } from './call-tile-frame';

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

export function CallTileActivity({ name, image, users, onJoin, ...props }: CallTileActivityProps) {
  const others = users.length - 1;
  const people = others > 0 ? `${users[0]?.name} & ${others} ${others === 1 ? 'other' : 'others'}` : `${users[0]?.name} is playing`;
  const pile = { users, max: 4 } as const;
  return (
    <CallTileFrame
      aria-label={`Call tile, activity, ${name}`}
      center={users.length > 0 && (
        <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[8px] bg-dc-opacity-black-60 text-center">
          <AvatarPile {...pile} size={56} className="@max-[400px]:hidden" />
          <AvatarPile {...pile} size={32} className="hidden @min-[301px]:@max-[400px]:flex" />
          <AvatarPile {...pile} size={24} className="@min-[301px]:hidden" />
          <span className="mt-1 text-[14px]/[18px] text-dc-text @max-[300px]:hidden @max-[400px]:text-[12px]/[16px]">{people}</span>
          <span className="my-1 text-[32px]/[40px] font-bold text-white @max-[400px]:text-[20px]/[24px] @max-[300px]:text-[14px]/[18px]">{name}</span>
          {onJoin && <Button variant="overlay-primary" className="pointer-events-auto mt-1 @max-[400px]:h-8 @max-[400px]:px-[11px] @max-[400px]:text-[14px]/[18px]" onClick={onJoin}>Join Activity</Button>}
        </span>
      )}
      {...props}
    >
      <img src={image} alt="" className="size-full object-cover" />
    </CallTileFrame>
  );
}
