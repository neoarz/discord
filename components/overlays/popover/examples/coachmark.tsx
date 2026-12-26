import { useState } from 'react';
import { Button } from '#components/button';
import { Popover } from '#components/popover';

const STEPS = [
  { title: 'Start an activity', text: 'Play a game together without leaving the call.' },
  { title: 'Bring your friends', text: 'Everyone in the call can join with one click.' },
];

export default function PopoverCoachmark() {
  const [step, setStep] = useState(0);
  const { title, text } = STEPS[step] ?? { title: '', text: '' };
  const isLast = step === STEPS.length - 1;
  return (
    <div className="w-[320px] grid justify-items-center gap-3.5 py-6">
      <Popover
        title={title}
        gradient="blue"
        actions={
          <div className="flex items-center justify-between">
            <span className="mt-1 ml-1 text-[12px]/[16px] font-medium text-dc-text-muted opacity-70">{step + 1} of {STEPS.length}</span>
            <Button variant="primary" size="sm" onClick={() => setStep(isLast ? 0 : step + 1)}>{isLast ? 'Done' : 'Next'}</Button>
          </div>
        }
      >
        {text}
      </Popover>
      <Button icon="game-controller" size="md" variant="secondary" aria-label="Start an Activity" />
    </div>
  );
}
