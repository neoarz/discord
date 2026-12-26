import { Nameplate } from '#components/nameplate';
import cityscapeImage from '#assets/nameplates/cityscape.png';
import koiPondImage from '#assets/nameplates/koi-pond.png';
import twilightImage from '#assets/nameplates/twilight.png';

export default function NameplatePreview() {
  return (
    <div className="flex w-fit gap-3 p-4">
      <span className="relative isolate size-[42px] overflow-hidden rounded-[4px] bg-dc-modal-background"><Nameplate type="preview" color="cobalt" image={twilightImage} /></span>
      <span className="relative isolate size-[42px] overflow-hidden rounded-[4px] bg-dc-modal-background"><Nameplate type="preview" color="violet" image={cityscapeImage} /></span>
      <span className="relative isolate size-[42px] overflow-hidden rounded-[4px] bg-dc-modal-background"><Nameplate type="preview" color="teal" image={koiPondImage} /></span>
    </div>
  );
}
