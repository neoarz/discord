import { AppField } from '#components/app-field';
import { AppSelect } from '#components/app-select';
import { TextArea } from '#components/text-area';
import { TextInput } from '#components/text-input';

export default function AppFieldBasic() {
  return (
    <div className="w-[400px] grid gap-4 p-6">
      <AppField label="Nickname"><TextInput defaultValue="neo" /></AppField>
      <AppField label="Channel" description="Where the message is posted." required><AppSelect placeholder="Choose a channel" /></AppField>
      <AppField label="Reason" description="Shown to the member." required><TextArea autosize placeholder="Why?" /></AppField>
      <AppField label="Slowmode" error="Enter a number."><TextInput defaultValue="soon" aria-invalid /></AppField>
    </div>
  );
}
