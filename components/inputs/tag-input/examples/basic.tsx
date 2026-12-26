import { TagInput } from '#components/tag-input';

export default function TagInputBasic() {
  return (
    <div className="w-[480px] grid gap-4 p-6">
      <TagInput aria-label="Patterns" placeholder={'^b(a|@)d$'} />
      <TagInput aria-label="Patterns with an error" defaultValue={['spoiler', 'free gift*', '*cheats*', 'a']} invalidValues={['a']} maxValues={1000} />
    </div>
  );
}
