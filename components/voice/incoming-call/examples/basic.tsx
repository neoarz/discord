import { IncomingCall } from '#components/incoming-call';

export default function IncomingCallBasic() {
  return (
    <div className="flex w-[528px] items-start justify-center gap-6">
      <IncomingCall name="neo" avatar="/avatars/neo.webp" />
      <IncomingCall name="Friday board games" avatar="/avatars/1.png" video />
    </div>
  );
}
