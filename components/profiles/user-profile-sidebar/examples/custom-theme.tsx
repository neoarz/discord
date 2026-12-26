import { UserProfileSidebar } from '#components/user-profile-sidebar';

export default function UserProfileSidebarCustomTheme() {
  return (
    <div className="w-[320px]">
      <UserProfileSidebar
        user={{ name: 'neo', avatar: '/avatars/neo.png', nameStyle: { effect: 'neon', colors: ['#2ee6c0'] } }}
        username="neoarz"
        status="dnd"
        colors={['#0f5e57', '#102a43']}
        friendship="friend"
        about="Always up for one more round."
        memberSince={{ date: 'Mar 3, 2021' }}
        note="Brings the snacks"
        mutualServerCount={1}
      />
    </div>
  );
}
