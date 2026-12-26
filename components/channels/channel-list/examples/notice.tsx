import { ChannelListNotice as Notice } from '#components/channel-list';

const PEOPLE = [
  { name: 'alex', avatar: '/avatars/2.png' },
  { name: 'sam', avatar: '/avatars/1.png' },
];

export default function ChannelListNotice() {
  return (
    <div className="grid w-[240px] bg-dc-background-base-lowest">
      <Notice title="How we plan game nights" location="Town Hall" locationIcon="stage" audience={12} people={PEOPLE} peopleText="alex and 1 other" buttonLabel="Listen In" />
      <Notice title="Board games in the park" status="happening" location="City Park" buttonLabel="Event Details" />
      <Notice title="Movie night" status="upcoming" time="Starting in 15m" location="Lounge" locationIcon="voice-normal" />
    </div>
  );
}
