import { TagGroup } from '#components/tag-group';

const GENRES = [
  { label: 'Strategy', emoji: '🎲' },
  { label: 'Racing', emoji: '🏎️' },
  { label: 'Puzzle', emoji: '🧩' },
  { label: 'Role-playing', emoji: '🧙' },
];

const MEMBERS = [
  { label: 'neo', avatar: '/avatars/neo.webp' },
  { label: 'sam', avatar: '/avatars/1.png' },
  { label: 'alex', avatar: '/avatars/2.png' },
];

export default function TagGroupBasic() {
  return (
    <div className="w-[400px] grid gap-6 p-6">
      <TagGroup aria-label="Games you like" tags={GENRES} size="sm" multiple defaultValue={['Strategy', 'Puzzle']} />
      <TagGroup aria-label="Filter by game" tags={GENRES} size="xs" variant="filter" defaultValue="Racing" />
      <TagGroup aria-label="Members" tags={MEMBERS} size="sm" removable />
    </div>
  );
}
