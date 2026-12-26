import { Accordion } from '#components/accordion';
import { Field } from '#components/field';
import { Select } from '#components/select';
import { Switch } from '#components/switch';

export default function AccordionBasic() {
  return (
    <div className="w-[480px] grid gap-2 p-6">
      <Accordion title="Game nights" description="3 events" icon="calendar" defaultOpen>Every Friday at 8 PM in Lounge.</Accordion>
      <Accordion title="Tournaments" />
      <Accordion variant="card" title="Activity Alerts" description="Receive notifications for DM or join activity that exceeds usual numbers for your server. Each notification will contain information about the activity, including time period and approximate number of joins or DMs." trailing={<Switch defaultChecked aria-label="Activity Alerts" />} defaultOpen>
        <div className="rounded-[8px] border border-dc-border-subtle p-3">
          <Field label="Safety Notifications Channel" helperText="Anyone with access to this text channel will be able to see the notifications.">
            <Select aria-label="Safety Notifications Channel" options={[{ label: 'moderators', icon: 'text' }]} defaultValue="moderators" />
          </Field>
        </div>
      </Accordion>
    </div>
  );
}
