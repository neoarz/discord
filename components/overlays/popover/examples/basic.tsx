import { Button } from '#components/button';
import { Popover } from '#components/popover';

export default function PopoverBasic() {
  return (
    <div className="w-[560px] py-4 flex items-start gap-8 px-6 pb-8">
      <Popover title="Meet your new inbox" badge="New" link={{ text: 'Learn more' }} actions={<Button variant="primary" size="sm">Got it</Button>}>
        Mentions, reminders and unread messages are now in one place.
      </Popover>
      <Popover title="Make it yours" image="/images/media/city.webp" gradient="purple" side="right" align="start" actions={<><Button variant="primary" size="sm">Try it</Button><Button variant="secondary" size="sm">Not now</Button></>}>
        Pick a color for the whole app.
      </Popover>
    </div>
  );
}
