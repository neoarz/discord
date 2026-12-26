import { InlineNotice } from '#components/inline-notice';

export default function InlineNoticeBasic() {
  return (
    <div className="w-[480px] py-4 grid gap-4 px-4">
      <InlineNotice>Changes appear for everyone after a few minutes.</InlineNotice>
      <InlineNotice variant="success">Your email is verified.</InlineNotice>
      <InlineNotice variant="warning">This server is still small. Some features open at 7 members.</InlineNotice>
      <InlineNotice variant="danger">Something went wrong. Please try again.</InlineNotice>
    </div>
  );
}
