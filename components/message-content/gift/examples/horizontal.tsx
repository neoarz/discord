import { Gift } from '#components/gift';
import { Message } from '#components/message';

export default function GiftHorizontal() {
  return (
    <div className="w-[760px] shrink-0 pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <Gift horizontal title="A wild gift appears!" state="claimed" actionLabel="Accept" giftBack>Hmm, it seems someone already claimed this gift.</Gift>
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:16 PM">
        <Gift horizontal title="You've been gifted a game!" image="/images/games/rocket-league-art.webp" state="claimed" launchable inLibrary>You accepted this gift. It is ready to play.</Gift>
      </Message>
    </div>
  );
}
