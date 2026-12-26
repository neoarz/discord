import { IncomingCall } from '#components/incoming-call';

export default function IncomingCallPreview() {
  return (
    <div className="grid w-[528px] justify-items-center">
      <IncomingCall name="Friday board games" avatar="/avatars/1.png" video preview="/images/media/living-room.webp" />
    </div>
  );
}
