import { EventCard } from '#components/event-card';

const OCCURRENCES = [
  { time: 'Fri Dec 25th · 8:00 PM' },
  { time: 'Fri Jan 1st · 8:00 PM', state: 'canceled' },
  { time: 'Fri Jan 8th · 8:00 PM' },
  { time: 'Fri Jan 15th · 8:00 PM' },
] as const;

export default function EventCardRepeating() {
  return (
    <div className="w-[554px]">
      <EventCard
        title="Friday Game Night"
        description="Every week, a new game."
        image="/images/media/lounge.webp"
        time="Fri Dec 25th · 8:00 PM"
        recurrence="Repeats every Friday"
        location="Game Table"
        user={{ name: 'neo', avatar: '/avatars/neo.webp' }}
        interestedCount={12}
        occurrences={OCCURRENCES}
      />
    </div>
  );
}
