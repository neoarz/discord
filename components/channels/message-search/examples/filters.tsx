import { MessageSearch, MessageSearchGroup, MessageSearchItem, MessageSearchPopout } from '#components/message-search';

export default function MessageSearchFilters() {
  return (
    <div className="flex h-[330px] w-[404px] flex-col items-end gap-4 p-6">
      <MessageSearch />
      <MessageSearch filters={[{ name: 'from', answer: 'neo' }, { name: 'has', answer: 'image' }]} defaultValue="snacks" />
      <MessageSearch filters={[{ name: 'from' }]}>
        <MessageSearchPopout>
          <MessageSearchGroup label="From User">
            <MessageSearchItem avatar="/avatars/neo.webp" label="neo" subtext="neo" selected />
            <MessageSearchItem avatar="/avatars/1.png" label="sam" subtext="sam_plays" />
            <MessageSearchItem avatar="/avatars/2.png" label="alex" subtext="alex_draws" />
          </MessageSearchGroup>
        </MessageSearchPopout>
      </MessageSearch>
    </div>
  );
}
