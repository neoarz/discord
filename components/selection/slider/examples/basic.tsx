import { Slider } from '#components/slider';

const percent = (value: number) => `${value}%`;

export default function SliderBasic() {
  return (
    <div className="w-[480px] grid gap-6 p-6 pt-12">
      <Slider aria-label="Input volume" defaultValue={62} formatValue={percent} open />
      <Slider aria-label="Chat font scaling" min={12} max={24} snap markers={[12, 14, 15, 16, 18, 20, 24]} defaultMarker={16} defaultValue={16} formatMarker={(size) => `${size}px`} />
      <Slider aria-label="Output volume" defaultValue={100} max={200} formatValue={percent} disabled />
    </div>
  );
}
