import { Radio } from '#components/radio';

export default function RadioStates() {
  return (
    <div className="w-[240px] grid gap-4 p-6">
      <Radio name="states">Off</Radio>
      <Radio name="states" defaultChecked>On</Radio>
      <Radio disabled>Disabled</Radio>
    </div>
  );
}
