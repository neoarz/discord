import { AppSelectSearch } from '#components/app-select';
import { Message } from '#components/message';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

const PEOPLE_AND_ROLES = [
  { label: 'neo', username: 'neo', avatar: '/avatars/neo.webp', status: 'online' },
  { label: 'Sam', username: 'sam', avatar: '/avatars/1.png', status: 'idle' },
  { label: 'alex', username: 'alex', avatar: '/avatars/2.png', status: 'offline' },
  { label: 'Moderator', roleColor: '#e67e22', memberCount: 4 },
  { label: 'Player', memberCount: 128 },
] as const;

export default function AppSelectPeopleAndRoles() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:22 AM">
        <AppSelectSearch options={PEOPLE_AND_ROLES} defaultValue={['neo', 'Moderator']} multiple open />
      </Message>
    </div>
  );
}
