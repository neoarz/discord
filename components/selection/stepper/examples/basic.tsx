import { Stepper } from '#components/stepper';

export default function StepperBasic() {
  return (
    <div className="w-[200px] grid gap-4 p-6">
      <Stepper aria-label="Mentions in a message" defaultValue={20} max={50} />
      <Stepper aria-label="At its smallest" min={1} />
      <Stepper aria-label="Disabled" defaultValue={5} disabled />
    </div>
  );
}
