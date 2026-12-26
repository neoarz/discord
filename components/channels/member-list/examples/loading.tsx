import { MemberList, MemberListSkeleton } from '#components/member-list';

export default function MemberListLoading() {
  return (
    <div data-discord-theme="dark" className="w-[265px]">
      <MemberList className="flow-root">
        <MemberListSkeleton />
      </MemberList>
    </div>
  );
}
