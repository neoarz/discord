import { SoundButton } from '#components/sound-button';

export default function SoundButtonBasic() {
  return (
    <div className="grid w-[468px] grid-cols-3 gap-2">
      <SoundButton name="Drum roll" emoji="🥁" />
      <SoundButton name="Applause" emoji="👏" hovered favorite />
      <SoundButton name="Big bell" emoji="🔔" playing />
      <SoundButton name="Train horn" emoji="🚂" locked />
      <SoundButton name="No picture" />
      <SoundButton name="A name that is much too long to fit" emoji="🦆" />
    </div>
  );
}
