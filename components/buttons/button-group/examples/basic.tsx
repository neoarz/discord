import { Button } from '#components/button';
import { ButtonGroup } from '#components/button-group';

export default function ButtonGroupBasic() {
  return (
    <div className="w-[400px] grid gap-6 p-6">
      <ButtonGroup>
        <Button variant="secondary" size="md">Cancel</Button>
        <Button size="md" variant="primary">Save</Button>
      </ButtonGroup>
      <ButtonGroup fullWidth>
        <Button variant="secondary" size="md">Not now</Button>
        <Button size="md" variant="primary">Continue</Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" fullWidth>
        <Button size="md" variant="primary">Join Server</Button>
        <Button variant="secondary" size="md">No, thanks</Button>
      </ButtonGroup>
    </div>
  );
}
