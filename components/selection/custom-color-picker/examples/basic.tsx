import { CustomColorPicker } from '#components/custom-color-picker';

const SUGGESTED = ['#1abc9c', '#3498db', '#9b59b6', '#f1c40f', '#e67e22'];

export default function CustomColorPickerBasic() {
  return (
    <div className="w-[580px] flex items-start gap-6 p-6">
      <CustomColorPicker />
      <CustomColorPicker defaultColor="#e67e22" suggestedColors={SUGGESTED} onPickFromScreen={() => {}} />
    </div>
  );
}
