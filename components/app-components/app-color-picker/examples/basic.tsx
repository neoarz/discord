import { AppColorPicker } from '#components/app-color-picker';
import { AppField } from '#components/app-field';

export default function AppColorPickerBasic() {
  return (
    <div className="grid h-[470px] w-[464px] content-start gap-6 p-4">
      <AppField label="Color of your team" required><AppColorPicker /></AppField>
      <AppField label="Color of your name"><AppColorPicker defaultValue="#eb459e" clearable open /></AppField>
    </div>
  );
}
