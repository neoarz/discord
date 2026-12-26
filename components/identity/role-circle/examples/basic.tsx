import { RoleCircle, RoleCircleOutlined } from '#components/role-circle';

const COLORS = ['#e67e22', '#2ecc71', ['#ff4cd2', '#5865f2'], ['#ff6b6b', '#ffd93d', '#6bcb77']];

export default function RoleCircleBasic() {
  return (
    <div className="w-[220px] py-4 grid gap-4 px-4">
      <div className="flex items-center gap-2">{COLORS.map((color) => <RoleCircle key={String(color)} color={color} />)}</div>
      <div className="flex items-center gap-3">{COLORS.map((color) => <RoleCircleOutlined key={String(color)} color={color} showBackground={false} />)}</div>
      <div className="flex items-center gap-3">{COLORS.map((color) => <RoleCircleOutlined key={String(color)} color={color} />)}</div>
    </div>
  );
}
