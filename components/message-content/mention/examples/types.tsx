import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

export default function MentionTypes() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:35 AM" content="<@neo> <#general> <@&Mods> <@&Events:#e67e22> </timer create:1> @everyone" />
      <Message content="<#Lounge:voice> <#Town hall:stage> <#news:announcements> <#help:forum> <#Friday plans:thread> <#staff:locked>" />
    </div>
  );
}
