import { useState } from 'react';
import { Button } from '#components/button';
import { AppField } from '#components/app-field';
import { Modal } from '#components/modal';
import { ModalLayer } from '#components/modal-layer';
import { TextInput } from '#components/text-input';

export default function ModalLayerOpen() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="w-[300px] grid place-items-center p-6">
      <Button variant="primary" size="sm" onClick={() => setIsOpen(true)}>Open a form</Button>
      <ModalLayer open={isOpen} onClose={() => setIsOpen(false)}>
        <Modal title="Create a channel" onClose={() => setIsOpen(false)}>
          <AppField label="Channel name" required><TextInput defaultValue="game-night" /></AppField>
        </Modal>
      </ModalLayer>
    </div>
  );
}
