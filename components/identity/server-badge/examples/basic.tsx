import { ServerBadge } from '#components/server-badge';

export default function ServerBadgeBasic() {
  return (
    <div className="flex w-[240px] flex-col gap-2 p-4">
      <span className="flex items-center gap-1"><ServerBadge type="verified" />Game Night</span>
      <span className="flex items-center gap-1"><ServerBadge type="partner" />Pixel Painters</span>
      <span className="flex items-center gap-1"><ServerBadge type="verified-partner" />Art Club</span>
      <span className="flex items-center gap-1"><ServerBadge type="staff" />Music</span>
      <span className="flex items-center gap-1"><ServerBadge type="community" access="invite" />Movie Club</span>
      <span className="flex items-center gap-1"><ServerBadge type="community" access="invite" boosts={{ level: 2, count: 9 }} />Book Club</span>
      <span className="flex items-center gap-1"><ServerBadge type="discoverable" access="public" />Speedrunners</span>
      <span className="flex w-fit items-center gap-1 rounded-[4px] bg-dc-background-brand px-1 text-white"><ServerBadge type="hub" />Study</span>
    </div>
  );
}
