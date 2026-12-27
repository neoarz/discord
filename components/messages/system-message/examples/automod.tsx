import { Mention } from '#components/mention';
import { SystemMessageAutomodLine } from '#components/system-message';

export default function SystemMessageAutomod() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessageAutomodLine
        time="11:20 AM"
        title={<>has blocked a message in <Mention type="channel" name="general" /></>}
        message={{ user: { name: 'alex', avatar: '/avatars/2.png' }, content: 'free prizes, click here right now', keyword: 'free' }}
        details={['Keyword: free', 'Rule: Block Spam', 'Timeout: 1 minute']}
      />
      <SystemMessageAutomodLine
        time="11:32 AM"
        title={<>has blocked a message in <Mention type="channel" name="general" /></>}
        message={{ user: { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' }, content: 'free prizes, click here right now', keyword: 'free' }}
        details={['Keyword: free', 'Rule: Block Spam']}
        actions={['Actions', 'Report Issues']}
        completed={[{ type: 'delete', label: 'neo deleted message 2 minutes ago' }, { type: 'completed', label: 'neo marked complete a minute ago' }]}
      />
    </div>
  );
}
