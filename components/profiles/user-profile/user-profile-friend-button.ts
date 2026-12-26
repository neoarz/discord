import type { IconName } from '#components/icon';

export const USER_PROFILE_FRIEND_BUTTONS = {
  none: { icon: 'user-plus', label: 'Add Friend' },
  friend: { icon: 'user-check', label: 'Friend' },
  sent: { icon: 'user-clock', label: 'Outgoing Friend Request' },
  received: { icon: 'user-clock', label: 'Incoming Friend Request' },
  'game-friend': { icon: 'user-platform', label: 'Game Friend' },
  'game-sent': { icon: 'user-clock', label: 'Outgoing Game Friend Request' },
  'game-received': { icon: 'user-clock', label: 'Incoming Game Friend Request' },
} as const satisfies Record<string, { icon: IconName; label: string }>;
