import { AppIconPicker } from '#components/app-icon-picker';

export default function AppIconPickerBasic() {
  return (
    <div className="w-[640px] p-3">
      <AppIconPicker defaultValue="Holo" />
    </div>
  );
}
