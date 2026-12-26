import { UnsavedChangesBar } from '#components/unsaved-changes-bar';

export default function UnsavedChangesBarBasic() {
  return (
    <div className="grid w-[600px] shrink-0 gap-4 p-2">
      <UnsavedChangesBar />
      <UnsavedChangesBar emphasized />
      <UnsavedChangesBar saveLabel="Unlock with Boosting" saveVariant="primary" />
      <UnsavedChangesBar saving />
      <UnsavedChangesBar disabled error="Too many server tag updates. Please try again later." />
    </div>
  );
}
