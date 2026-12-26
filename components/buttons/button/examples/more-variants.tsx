import { Button } from '#components/button';

export default function ButtonMoreVariants() {
  return (
    <div className="w-[640px] flex flex-wrap items-center gap-4 p-6">
      <Button size="md" variant="primary">Save Changes</Button>
      <Button variant="secondary" size="md">Cancel</Button>
      <Button size="md" variant="danger">Delete Server</Button>
      <Button size="md" variant="danger-secondary">Leave Server</Button>
      <Button size="md" variant="success">Join Voice</Button>
      <Button size="md" variant="overlay-primary">Watch</Button>
      <Button size="md" variant="overlay-secondary">Dismiss</Button>
      <Button size="md" variant="color-mix">View Quest</Button>
      <Button size="md" variant="expressive" icon="nitro-wheel">Get Nitro</Button>
      <Button size="md" variant="primary" disabled>Disabled</Button>
    </div>
  );
}
