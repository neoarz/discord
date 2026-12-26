import { ColorPickerGradient } from '#components/color-picker';

export default function ColorPickerGradients() {
  return (
    <div className="grid w-[510px] gap-6 p-6">
      <ColorPickerGradient aria-label="Role gradient" />
      <ColorPickerGradient aria-label="Role gradient" defaultValue={['#1abc9c', '#f1f7ff']} />
      <ColorPickerGradient aria-label="Role gradient" disabled />
    </div>
  );
}
