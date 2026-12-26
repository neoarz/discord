import { BoostProgressLevel, BoostProgressLevels, BoostProgressPerk } from '#components/boost-progress';

export default function BoostProgressTiers() {
  return (
    <div className="w-[680px] py-4">
      <BoostProgressLevels>
        <BoostProgressLevel level={1} state="reached" />
        <BoostProgressLevel level={2} state="current" progress={3 / 7}>
          <BoostProgressPerk icon="reaction" title="150 Emoji Slots" description="50 more than Level 1." />
          <BoostProgressPerk icon="waveform" title="256 Kbps Audio" description="Clearer sound in voice channels." />
          <BoostProgressPerk icon="image" new title="Server Banner" description="A picture over your channels." />
        </BoostProgressLevel>
        <BoostProgressLevel level={3} />
      </BoostProgressLevels>
    </div>
  );
}
