import { SystemMessageAlertCard, SystemMessageAutomodLine, SystemMessageEnabledBy, SystemMessageLink } from '#components/system-message';

export default function SystemMessageIncident() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessageAutomodLine time="11:20 AM" title="safety alert!">
        <SystemMessageAlertCard title="Unusual Join Activity Detected" details={['~40 Joins Actioned', '2 minutes ago']} actions={['Actions', 'Mark as resolved']}>
          Activity began on 12/25/2026, 11:18 AM. Discord is serving CAPTCHA to all joiners and blocks suspicious joins and DMs. Enable security actions and review members, if needed.
        </SystemMessageAlertCard>
      </SystemMessageAutomodLine>
      <SystemMessageAutomodLine time="11:21 AM">
        <SystemMessageAlertCard variant="success" title="Activity Alerts Enabled" details={[<SystemMessageEnabledBy key="enabled-by" user={{ name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' }} />, '1 minute ago']}>
          New and improved Activity Alerts are monitoring your server safety. AutoMod will send a message here if there is any DM or join activity that exceed what is normal for your server.
        </SystemMessageAlertCard>
      </SystemMessageAutomodLine>
      <SystemMessageAutomodLine time="11:22 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> enabled security actions until 12/25/2026, 1:00 PM.</SystemMessageAutomodLine>
      <SystemMessageAutomodLine time="11:23 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> disabled security actions.</SystemMessageAutomodLine>
    </div>
  );
}
