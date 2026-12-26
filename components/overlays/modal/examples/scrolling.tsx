import { AppField } from '#components/app-field';
import { Modal } from '#components/modal';
import { TextArea } from '#components/text-area';
import { TextInput } from '#components/text-input';

export default function ModalScrolling() {
  return (
    <div className="w-[480px] grid place-items-center">
      <Modal title="Join Game Night" submitLabel="Send" loading className="max-h-[420px]">
        <AppField label="What should we call you?" required><TextInput defaultValue="neo" /></AppField>
        <AppField label="Which games do you play?"><TextArea autosize defaultValue="Mostly co-op games" /></AppField>
        <AppField label="When can you play?"><TextInput defaultValue="Friday evening" /></AppField>
        <AppField label="Anything else?"><TextArea autosize /></AppField>
      </Modal>
    </div>
  );
}
