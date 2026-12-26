import { TextInput, TextInputButton } from '#components/text-input';

export default function TextInputAccessories() {
  return (
    <div className="w-[400px] grid gap-4 p-6">
      <TextInput aria-label="Server" icon="magnifying-glass" defaultValue="Game Night" clearable />
      <TextInput aria-label="Invite link" prefix="discord.gg/" defaultValue="game-night" />
      <TextInput aria-label="Phone number" prefix="US +1" onPrefixClick={() => {}} />
      <TextInput aria-label="Password" type="password" defaultValue="hunter22" revealable />
      <TextInput aria-label="Date" defaultValue="12/25/2026" trailing={<TextInputButton icon="calendar" label="Open calendar" />} />
      <TextInput aria-label="Status" defaultValue="Playing with friends" maxLength={128} showCharacterCount />
      <TextInput aria-label="Small" size="sm" icon="magnifying-glass" defaultValue="Small" clearable />
      <TextInput aria-label="Read only" defaultValue="Only to read" readOnly />
    </div>
  );
}
