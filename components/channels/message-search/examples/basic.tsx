import { MessageSearch, MessageSearchGroup, MessageSearchItem, MessageSearchPopout } from '#components/message-search';

function clear() {}

export default function MessageSearchBasic() {
  return (
    <div className="flex h-[490px] w-[404px] items-start justify-end p-6">
      <MessageSearch placeholder="Search Game Night">
        <MessageSearchPopout>
          <MessageSearchGroup label="Filters">
            <MessageSearchItem icon="user" label="From a specific user" subtext={{ name: 'from', answer: 'user' }} selected />
            <MessageSearchItem icon="text" label="Sent in a specific channel" subtext={{ name: 'in', answer: 'channel' }} />
            <MessageSearchItem icon="attachment" label="Includes a specific type of data" subtext={{ name: 'has', answer: 'link, embed or file' }} />
            <MessageSearchItem icon="at" label="Mentions a specific user" subtext={{ name: 'mentions', answer: 'user' }} />
            <MessageSearchItem icon="filters-horizontal" label="More filters" subtext="dates, author type, and more" />
          </MessageSearchGroup>
          <MessageSearchGroup label="History" onClear={clear}>
            <MessageSearchItem icon="magnifying-glass" filter={{ name: 'from', answer: 'neo', avatar: '/avatars/neo.webp' }} label="snacks" />
            <MessageSearchItem icon="magnifying-glass" filter={{ name: 'in', answer: 'general', icon: 'text' }} label="friday" />
          </MessageSearchGroup>
        </MessageSearchPopout>
      </MessageSearch>
    </div>
  );
}
