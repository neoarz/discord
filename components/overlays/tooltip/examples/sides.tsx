import { Button } from '#components/button';
import { Tooltip } from '#components/tooltip';

export default function TooltipSides() {
  return (
    <div className="flex w-[480px] justify-center gap-3 px-20 py-14">
      <Tooltip label="Before" side="left" open><Button variant="secondary" size="sm">Left</Button></Tooltip>
      <Tooltip label="Above" open><Button variant="secondary" size="sm">Top</Button></Tooltip>
      <Tooltip label="Below" side="bottom" open><Button variant="secondary" size="sm">Bottom</Button></Tooltip>
      <Tooltip label="After" side="right" open><Button variant="secondary" size="sm">Right</Button></Tooltip>
    </div>
  );
}
