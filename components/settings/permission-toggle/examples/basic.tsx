import { PermissionToggle } from '#components/permission-toggle';

export default function PermissionToggleBasic() {
  return (
    <div className="grid w-[280px] justify-items-center gap-4 p-2">
      <PermissionToggle label="View Channel" defaultValue="deny" />
      <PermissionToggle label="Send Messages" />
      <PermissionToggle label="Embed Links" defaultValue="allow" />
      <PermissionToggle label="Attach Files" defaultValue="allow" disabled />
    </div>
  );
}
