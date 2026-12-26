import { DisplayName } from '#components/display-name';

export default function DisplayNameBasic() {
  return (
    <div className="w-[240px] py-4 grid justify-items-start gap-3 px-4 font-medium">
      <DisplayName>neo</DisplayName>
      <DisplayName roleColor="#e67e22">sam</DisplayName>
      <DisplayName roleColor={['#ff4cd2', '#5865f2']}>alex of Game Night</DisplayName>
      <DisplayName roleColor={['#a9c9ff', '#ffbbec', '#ffc3a0']}>neo the third</DisplayName>
      <DisplayName roleColor={['#ff4cd2', '#5865f2']} glowing>alex of Game Night</DisplayName>
    </div>
  );
}
