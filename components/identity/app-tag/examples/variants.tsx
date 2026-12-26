import { AppTag } from '#components/app-tag';

export default function AppTagVariants() {
  return (
    <div className="w-[160px] grid gap-4 p-6">
      <div><AppTag /></div>
      <div><AppTag verified /></div>
      <div><AppTag type="official" /></div>
      <div><AppTag type="official" verified={false} /></div>
      <div><AppTag type="server" /></div>
      <div><AppTag type="original-poster" /></div>
      <div><AppTag type="staff" /></div>
      <div><AppTag type="not-staff" /></div>
    </div>
  );
}
