import { EventCard } from '#components/event-card';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function EventCardBasic() {
  return (
    <div className="w-[554px]">
      <EventCard
        title="Friday Game Night"
        description="Bring your **favorite** board game. New players are welcome!"
        time="Fri Dec 25th · 8:00 PM"
        location="Game Table"
        user={NEO}
        interestedCount={12}
        interested
        shareable
      />
    </div>
  );
}
