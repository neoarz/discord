import { Badge } from '#components/badge';
import { Field } from '#components/field';
import { Select } from '#components/select';
import { Switch } from '#components/switch';
import { TextArea } from '#components/text-area';
import { TextInput, TextInputCount } from '#components/text-input';

export default function FieldBasic() {
  return (
    <div className="w-[440px] grid gap-6 p-6">
      <Field label="Nickname" helperText="Only this server sees it." trailing={<TextInputCount text="neo" maxLength={32} />}><TextInput defaultValue="neo" maxLength={32} /></Field>
      <Field label="Reason" description="Shown to the member." required><TextArea placeholder="Why?" /></Field>
      <Field label="Slowmode" error="Enter a number."><TextInput defaultValue="soon" /></Field>
      <Field label="Invite link" icon="link" badge={<Badge variant="primary">New</Badge>} success="This link is free."><TextInput defaultValue="game-night" /></Field>
      <Field label="Inactive channel" layout="horizontal"><Select options={[{ label: 'Lounge' }]} defaultValue="Lounge" className="w-50" /></Field>
      <Field label="Default notifications" description="Members can change this for themselves." layout="horizontal" disabled><Switch /></Field>
    </div>
  );
}
