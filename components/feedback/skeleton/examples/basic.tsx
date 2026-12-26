import { Skeleton, SkeletonText } from '#components/skeleton';

export default function SkeletonBasic() {
  return (
    <div className="grid w-[420px] gap-6 rounded-[12px] bg-dc-background-surface-higher p-6">
      {[['w-24', 'w-72'], ['w-32', 'w-56']].map(([name, text]) => (
        <div key={name} className="flex gap-4">
          <Skeleton type="circle" className="size-10 shrink-0" />
          <div className="grid gap-2">
            <Skeleton type="line" className={name} />
            <Skeleton type="line" className={text} />
          </div>
        </div>
      ))}
      <Skeleton className="h-28 w-52" />
      <SkeletonText className="w-fit">Summarizing the conversation...</SkeletonText>
    </div>
  );
}
