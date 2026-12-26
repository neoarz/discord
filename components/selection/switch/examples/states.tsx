import { Switch } from '#components/switch';

export default function SwitchStates() {
  return (
    <div className="w-[240px] grid gap-4 p-6">
      <Switch />
      <Switch defaultChecked />
    </div>
  );
}
