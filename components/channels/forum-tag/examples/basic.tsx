import { useState } from 'react';
import { ForumTag, ForumTagOverflow } from '#components/forum-tag';

const TAGS = [{ name: 'Strategy', emoji: '🧩' }, { name: 'Looking for group', emoji: '👋' }, { name: 'Question' }];
const MORE = [{ name: 'Party games', emoji: '🎉' }, { name: 'Solo' }];

export default function ForumTagBasic() {
  const [selected, setSelected] = useState('Strategy');
  return (
    <div className="grid w-[448px] gap-4">
      <div className="flex gap-2">
        {TAGS.map((tag) => <ForumTag key={tag.name} {...tag} selected={tag.name === selected} onClick={() => setSelected(tag.name)} />)}
      </div>
      <div className="flex gap-2">
        {TAGS.map((tag) => <ForumTag key={tag.name} {...tag} size="sm" />)}
        <ForumTagOverflow tags={MORE} />
      </div>
      <div className="flex gap-2">
        <ForumTag name="Removable" emoji="✏️" removable />
        <ForumTag name="Disabled" emoji="🔒" disabled onClick={() => undefined} />
      </div>
      <div className="flex gap-2">
        <ForumTag name="Danger" variant="danger" />
        <ForumTag name="Success" variant="success" />
        <ForumTag name="Warning" variant="warning" />
      </div>
    </div>
  );
}
