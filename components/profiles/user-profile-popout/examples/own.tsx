import { UserProfilePopout } from '#components/user-profile-popout';

export default function UserProfilePopoutOwn() {
  return (
    <div className="w-[332px] py-4 px-4">
      <UserProfilePopout
        user={{ name: 'neo', avatar: '/avatars/neo.png' }}
        username="neoarz"
        serverTag={{ name: 'levi', badge: 'leaf' }}
        colors={['#ffffff', '#5787ca']}
        editable
        editableRoles
        about="climb the mountain not so the world can see you, but so you can see the world"
        roles={[{ name: 'Moderator', color: '#3498db' }]}
      />
    </div>
  );
}
