import { Button } from '#components/button';
import { Modal } from '#components/modal';
import { SearchBar } from '#components/search-bar';

const SERVERS = ['Game Night', 'Book Club', 'Movie Club', 'Chess Club', 'Art Club', 'Music'];

export default function ModalList() {
  return (
    <div className="w-[660px] h-[390px] grid place-items-center">
      <Modal
        size="lg"
        list
        title="Invite an app"
        badge="Beta"
        badgePosition="end"
        subtitle="Only servers that you manage"
        subtitleIcon="lock"
        dismissable={false}
        controls={<SearchBar placeholder="Search servers" />}
        actions={<Button variant="secondary" size="md">Cancel</Button>}
        className="h-[390px]"
      >
        {SERVERS.map((name) => <div key={name} className="text-[16px]/[20px]">{name}</div>)}
      </Modal>
    </div>
  );
}
