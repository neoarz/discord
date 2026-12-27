import { Button } from '#components/button';
import { Modal } from '#components/modal';

export default function ModalHero() {
  return (
    <div className="w-[440px] grid place-items-center">
      <Modal title="Your server is ready" subtitle="Invite some friends to get started." image="/images/media/party.webp" badge="New" gradient size="sm" actions={<Button size="md" variant="primary">Got it</Button>}>
        You can change its name and picture at any time.
      </Modal>
    </div>
  );
}
