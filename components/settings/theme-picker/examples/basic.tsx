import { ThemePicker, ThemePickerTile } from '#components/theme-picker';

export default function ThemePickerBasic() {
  return (
    <div className="grid w-[480px] gap-8 p-2">
      <ThemePicker defaultValue="ash" />
      <ThemePicker defaultValue="system" />
      <div className="flex gap-2">
        <ThemePickerTile label="New" background="linear-gradient(#5865f2, #e91e63)" badge />
        <ThemePickerTile label="Locked" background="linear-gradient(#5865f2, #e91e63)" locked />
        <ThemePickerTile label="Disabled" background="linear-gradient(#5865f2, #e91e63)" disabled />
      </div>
    </div>
  );
}
