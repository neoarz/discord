import { EventCard } from '#components/event-card';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };
const SAM = { name: 'sam', avatar: '/avatars/1.png' };
const ALEX = { name: 'alex', avatar: '/avatars/2.png' };

export default function EventCardStates() {
  return (
    <div className="w-[554px] flex flex-col gap-4">
      <EventCard title="Painting Workshop" time="Sun Dec 27th · 3:00 PM" state="new" location="Workshop" user={SAM} interestedCount={1} editable />
      <EventCard title="Chess Finals" time="Starting in 10m" startTime="Today at 6:00 PM" state="soon" locationType="stage" location="Main Stage" interestedCount={8} private />
      <EventCard title="Ask the Designers" time="Live Now" state="live" locationType="stage" location="Main Stage" user={NEO} interestedCount={24} speakers={[NEO, SAM, ALEX]} speakerCount={7} />
      <EventCard title="Picnic in the Park" time="Happening Now" endTime="6:00 PM" state="live" locationType="external" location="The big oak tree" interestedCount={5} editable shareable />
      <EventCard title="Puzzle Hour" time="Live Now" state="live" location="Game Table" interestedCount={3} joined shareable />
      <EventCard title="Movie Marathon" time="Mon Dec 28th · 1:00 PM" endTime="Mon Dec 28th · 9:00 PM" locationType="external" location="Our living room" interestedCount={4} visiting />
    </div>
  );
}
