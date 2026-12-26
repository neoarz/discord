import { MutualList, MutualListEmpty, MutualListSkeleton } from '#components/mutual-list';

export default function MutualListStates() {
  return (
    <div className="w-[340px] py-4 grid gap-4 px-4">
      <MutualList><MutualListSkeleton count={3} /></MutualList>
      <MutualListEmpty title="You don't have any servers in common">Shared server inventory: empty but full of potential ✨</MutualListEmpty>
    </div>
  );
}
