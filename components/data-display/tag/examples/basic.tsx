import { Tag } from '#components/tag';

const SIZES = ['xs', 'sm', 'md'] as const;
const ignore = () => {};

export default function TagBasic() {
  return (
    <div className="w-[560px] grid justify-items-start gap-6 p-6">
      {SIZES.map((size) => (
        <div key={size} className="flex flex-wrap gap-2">
          <Tag size={size}>Game Night</Tag>
          <Tag size={size} avatar="/avatars/neo.webp">neo</Tag>
          <Tag size={size} color="#3498db">Players</Tag>
          <Tag size={size} icon="game-controller" onRemove={size === 'xs' ? undefined : ignore}>Games</Tag>
          <Tag size={size} selected onClick={ignore}>Selected</Tag>
          <Tag size={size} variant="filter" onClick={ignore}>Filter</Tag>
          <Tag size={size} disabled>Disabled</Tag>
        </div>
      ))}
    </div>
  );
}
