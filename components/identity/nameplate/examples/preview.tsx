import { Nameplate } from '#components/nameplate';
import cityscapeImage from '#assets/nameplates/cityscape.png';
import cityscapeMoving from '#assets/nameplates/cityscape-moving.webp';
import koiPondImage from '#assets/nameplates/koi-pond.png';
import koiPondMoving from '#assets/nameplates/koi-pond-moving.webp';
import twilightImage from '#assets/nameplates/twilight.png';
import twilightMoving from '#assets/nameplates/twilight-moving.webp';

export default function NameplatePreview() {
  return (
    <div className="flex w-fit gap-3 p-4">
      <span className="relative isolate size-[42px] overflow-hidden rounded-[4px] bg-dc-modal-background"><Nameplate type="preview" hovered color="cobalt" image={twilightImage} movingImage={twilightMoving} /></span>
      <span className="relative isolate size-[42px] overflow-hidden rounded-[4px] bg-dc-modal-background"><Nameplate type="preview" hovered color="violet" image={cityscapeImage} movingImage={cityscapeMoving} /></span>
      <span className="relative isolate size-[42px] overflow-hidden rounded-[4px] bg-dc-modal-background"><Nameplate type="preview" hovered color="teal" image={koiPondImage} movingImage={koiPondMoving} /></span>
    </div>
  );
}
