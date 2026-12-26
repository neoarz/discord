import { TextButton } from '#components/text-button';

export default function TextButtonBasic() {
  return (
    <div className="w-[400px] flex flex-wrap items-center gap-6 p-6">
      <TextButton>Learn more</TextButton>
      <TextButton hovered>Learn more</TextButton>
      <TextButton variant="secondary">Back</TextButton>
      <TextButton variant="danger">Remove</TextButton>
      <TextButton disabled>Disabled</TextButton>
      <TextButton size="sm">Small</TextButton>
      <TextButton size="sm" lines={2} className="w-40">See who can view this channel and its messages</TextButton>
      <TextButton size="xs">Smaller</TextButton>
      <span className="rounded-[4px] bg-dc-background-brand px-2 py-1"><TextButton variant="always-white">On a color</TextButton></span>
    </div>
  );
}
