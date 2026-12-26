import { ProgressBar } from '#components/progress-bar';

export default function ProgressBarBasic() {
  return (
    <div className="w-[360px] py-4 grid gap-5 px-4">
      <ProgressBar label="Uploading" value={65} size="lg" />
      <ProgressBar label="Uploading" value={40} />
      <ProgressBar label="Uploading" value={80} size="sm" />
      <ProgressBar label="Uploading" value={25} size="xs" />
      <ProgressBar label="Boosting" value={55} size="lg" color="linear-gradient(to right, var(--dc-guild-boosting-blue-for-gradients), var(--dc-guild-boosting-purple-for-gradients))" />
      <ProgressBar label="Loading" indeterminate size="lg" />
    </div>
  );
}
