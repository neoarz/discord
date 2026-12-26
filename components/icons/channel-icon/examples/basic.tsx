import { CHANNEL_TYPES, ChannelIcon } from '#components/channel-icon';

export default function ChannelIconBasic() {
  return (
    <div className="w-[600px] py-4 grid grid-cols-[1fr_repeat(5,86px)] items-center justify-items-center gap-x-2 gap-y-3 px-4 text-[14px]/[20px]">
      {['', 'normal', 'private', 'spoiler', 'ageRestricted', 'locked'].map((state) => <span key={state} className="text-[12px]/[16px] text-dc-text-muted">{state}</span>)}
      {CHANNEL_TYPES.map((type) => (
        <div key={type} className="contents">
          <span className="justify-self-start">{type}</span>
          <ChannelIcon type={type} />
          <ChannelIcon type={type} private />
          <ChannelIcon type={type} spoiler />
          <ChannelIcon type={type} ageRestricted />
          <ChannelIcon type={type} locked />
        </div>
      ))}
    </div>
  );
}
