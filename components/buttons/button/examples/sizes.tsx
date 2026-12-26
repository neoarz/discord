import { Button } from '#components/button';

const SIZES = ['xs', 'sm', 'md'] as const;

export default function ButtonSizes() {
  return (
    <div className="w-[600px] grid gap-4 p-6">
      {SIZES.map((size) => (
        <div key={size} className="flex items-center gap-3">
          <Button size={size} variant="primary">Save</Button>
          <Button variant="secondary" size={size} icon="plus-medium">Add</Button>
          <Button variant="secondary" size={size} icon="chevron-small-down" iconPosition="end">Sort</Button>
          <Button size={size} variant="primary" loading>Save</Button>
          <Button size={size} icon="trash" label="Delete" variant="danger-secondary" />
          <Button size={size} icon="settings" label="Settings" />
        </div>
      ))}
      <Button size="md" variant="primary" fullWidth>Continue</Button>
    </div>
  );
}
