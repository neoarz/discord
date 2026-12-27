import { TagInput } from '#components/tag-input';

export default function TagInputBasic() {
  return (
    <div className="w-[480px] grid gap-4 p-6">
      <TagInput aria-label="Patterns" placeholder={'^b(a|@)d$'} />
      <TagInput aria-label="Patterns with an error" defaultValue={['spoilers?', 'free\\s+gifts?', '(cheats|hacks)', '(a']} invalidValues={['(a']} maxValues={10} />
    </div>
  );
}
