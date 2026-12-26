import { ColorPicker } from '#components/color-picker';

export default function ColorPickerBasic() {
  return (
    <div className="w-[510px] grid gap-6 p-6">
      <ColorPicker aria-label="Role color" defaultValue="#3498db" />
      <ColorPicker aria-label="Role color" defaultValue="#e67e22" disabled />
      <ColorPicker aria-label="Role color" defaultValue="#7a5cff" open />
    </div>
  );
}
