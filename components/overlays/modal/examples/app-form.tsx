import { AppField } from '#components/app-field';
import { AppSelect } from '#components/app-select';
import { Modal } from '#components/modal';
import { TextArea } from '#components/text-area';

export default function ModalAppForm() {
  return (
    <div className="w-[480px] grid place-items-center">
      <Modal title="Welcome message" iconUrl="/avatars/0.png">
        <AppField label="Channel" description="Where the message is posted." required>
          <AppSelect placeholder="Choose a channel" className="max-w-none" />
        </AppField>
        <AppField label="Message" required>
          <TextArea autosize defaultValue="Welcome to the server!" />
        </AppField>
      </Modal>
    </div>
  );
}
