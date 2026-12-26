import { TextInput } from '#components/text-input';

export default function TextInputBasic() {
  return (
    <div className="w-[400px] grid gap-4 p-6">
      <TextInput aria-label="Nickname" defaultValue="neo" />
      <TextInput aria-label="Search" placeholder="Search roles" />
      <TextInput aria-label="Server name" defaultValue="Game Night" disabled />
      <TextInput aria-label="Invite link" defaultValue="game night!" aria-invalid />
    </div>
  );
}
