import { Icon } from '#components/icon';
import { InviteBox, InviteText } from './invite-box';

export interface InviteExpiredProps {
  /** You sent the invite. It changes the wording. */
  own?: boolean;
  /** Says that you are banned from the server. It has no effect with `own`. */
  banned?: boolean;
  /** Why an invite that is not expired could not be accepted, such as a full server. It replaces the words `Invalid Invite` and the advice. */
  error?: {
    /** The red line, such as `This server is currently full.` */
    readonly title: string;
    /** The line below it, such as `Please try again later.` */
    readonly description: string;
  };
  /** Classes for the card. */
  className?: string;
}

export function InviteExpired({ own, banned, error, className }: InviteExpiredProps) {
  if (error) {
    return (
      <InviteBox strong title={own ? 'You sent an invite, but...' : 'You received an invite, but...'} className={className}>
        <InviteExpiredIcon />
        <InviteText title={error.title} titleClass={EXPIRED_TITLE_CLASS}>{error.description}</InviteText>
      </InviteBox>
    );
  }
  const advice = banned ? "Uh-oh. Looks like you've been banned." : 'Ask for a new invite';
  return (
    <InviteBox title={own ? 'You sent an invite, but' : "You've been invited, but"} className={className}>
      <div className="flex max-w-full items-center gap-4">
        <InviteExpiredIcon />
        <InviteText title="Invalid Invite" titleClass="mb-1 font-medium text-dc-text-feedback-critical">{own ? 'Try sending a new invite' : advice}</InviteText>
      </div>
    </InviteBox>
  );
}

export const EXPIRED_TITLE_CLASS = 'font-semibold whitespace-normal text-dc-text-feedback-critical';

export function InviteExpiredIcon() {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-[12px] border border-[#d22d391f] bg-[#d22d391f] text-dc-icon-feedback-critical">
      <Icon name="envelope" size={26} />
    </span>
  );
}

export function InviteResolving({ className }: {
  /** Classes for the card. */
  className?: string;
}) {
  return <InviteBox strong title="Resolving Invite" className={className}><InviteSkeleton /></InviteBox>;
}

const RESOLVING_MASK = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='259' height='50' viewBox='6.122 5.864 259 50'%3E%3Cpath fill-rule='evenodd' d='M68.122 11.864h124a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3h-124a3 3 0 0 1-3-3v-14a3 3 0 0 1 3-3m0 24h194a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-194a3 3 0 0 1-3-3v-10a3 3 0 0 1 3-3m-42.77-30h11.54c6.687 0 9.112.696 11.556 2.003a13.63 13.63 0 0 1 5.67 5.67c1.31 2.447 2.004 4.87 2.004 11.557v11.54c0 6.687-.696 9.112-2.003 11.556a13.63 13.63 0 0 1-5.67 5.67c-2.447 1.31-4.87 2.004-11.557 2.004h-11.54c-6.687 0-9.112-.696-11.556-2.003a13.63 13.63 0 0 1-5.67-5.67c-1.31-2.447-2.004-4.87-2.004-11.557v-11.54c0-6.687.696-9.112 2.003-11.556a13.63 13.63 0 0 1 5.67-5.67c2.447-1.31 4.87-2.004 11.557-2.004'/%3E%3C/svg%3E")`;

export function InviteSkeleton() {
  return (
    <div aria-hidden className="flex w-full flex-wrap items-center gap-4 overflow-hidden">
      <span className="relative h-[50px] shrink-0 grow-1000 basis-[259px] overflow-hidden" style={{ maskImage: RESOLVING_MASK, maskRepeat: 'no-repeat' }}><Sweep /></span>
      <span className="relative h-[38px] min-w-[66px] flex-1 overflow-hidden rounded-[3px]"><Sweep /></span>
    </div>
  );
}

function Sweep() {
  return <span className="absolute inset-y-0 left-0 w-[760px] bg-[linear-gradient(to_right,var(--dc-primary-600),var(--dc-primary-500),var(--dc-primary-600))] animate-[dc-invite-resolving_4s_ease-in-out_infinite] dc-light:bg-[linear-gradient(to_right,var(--dc-primary-100),var(--dc-primary-200),var(--dc-primary-100))]" />;
}
