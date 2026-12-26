import { Button } from '#components/button';
import { Checkbox } from '#components/checkbox';
import { InlineNotice } from '#components/inline-notice';
import { Modal } from '#components/modal';

export default function ModalHeader() {
  return (
    <div className="w-[480px] grid place-items-center">
      <Modal
        title="Share your clip"
        badge="New"
        subtitle="Everyone in Game Night can watch it."
        notice={<InlineNotice variant="warning">Your clip is longer than 30 seconds.</InlineNotice>}
        footerStart={<Checkbox className="text-[14px]/[18px]">Don’t show this again</Checkbox>}
        actions={<><Button variant="secondary" size="md">Cancel</Button><Button size="md" variant="primary">Share</Button></>}
      >
        Clips stay in the channel until you delete them.
      </Modal>
    </div>
  );
}
