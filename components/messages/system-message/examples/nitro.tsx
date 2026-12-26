import { SystemMessageNitroCard, SystemMessageTrialCard } from '#components/system-message';

export default function SystemMessageNitro() {
  return (
    <div className="w-[700px] pb-4">
      <SystemMessageTrialCard userName="sam" expires="Expires in 2 days" />
      <SystemMessageTrialCard userName="alex" own />
      <SystemMessageNitroCard>Upload bigger files with Nitro.</SystemMessageNitroCard>
    </div>
  );
}
