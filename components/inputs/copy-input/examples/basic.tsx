import { CopyInput } from '#components/copy-input';

const LINK = 'https://discord.gg/game-night';

export default function CopyInputBasic() {
  return (
    <div className="w-[400px] grid gap-4 p-6">
      <CopyInput aria-label="Invite link" value={LINK} />
      <CopyInput aria-label="Invite link" value={LINK} variant="primary" />
      <CopyInput aria-label="Invite link" value={LINK} state="copied" />
      <CopyInput aria-label="Invite link" value={LINK} state="failed" />
      <CopyInput aria-label="Invite link" value={LINK} disabled />
    </div>
  );
}
