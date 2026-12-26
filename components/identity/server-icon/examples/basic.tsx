import { ServerIcon } from '#components/server-icon';

export default function ServerIconBasic() {
  return (
    <div className="w-[240px] grid gap-4 p-6">
      <div className="flex items-center gap-3">
        <ServerIcon name="Game Night" src="/images/servers/game-night.webp" />
        <ServerIcon name="Book Club" />
      </div>
      <div className="flex items-center gap-3 rounded-[8px] bg-dc-background-surface-highest p-3">
        <ServerIcon name="Study" size={24} />
        <ServerIcon name="Book Club" size={30} className="rounded-[9px]" />
        <ServerIcon name="Pixel Painters" size={50} />
      </div>
    </div>
  );
}
