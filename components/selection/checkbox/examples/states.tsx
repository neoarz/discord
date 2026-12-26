import { Checkbox } from '#components/checkbox';

export default function CheckboxStates() {
  return (
    <div className="w-[260px] grid gap-4 p-6">
      <Checkbox>Off</Checkbox>
      <Checkbox defaultChecked>On</Checkbox>
      <Checkbox disabled>Disabled</Checkbox>
      <Checkbox subtle>Don’t show this again</Checkbox>
    </div>
  );
}
