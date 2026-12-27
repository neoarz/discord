import { Button } from '#components/button';
import { EXPIRED_TITLE_CLASS, InviteExpiredIcon, InviteSkeleton } from './invite-expired';
import { InviteBox, InviteText } from './invite-box';

export interface InviteTemplateProps {
  /** The name of the template. */
  name: string;
  /** How many servers were made with it. */
  usageCount: number;
  /** `loading` is while Discord looks the link up, and `expired` is for a link that no longer works. Both hide the other fields. */
  state?: 'open' | 'loading' | 'expired';
  /** Called by the View Template button. */
  onView?: () => void;
  /** Classes for the card. */
  className?: string;
}

export function InviteTemplate({ name, usageCount, state = 'open', onView, className }: InviteTemplateProps) {
  if (state === 'loading') return <InviteBox strong title="Loading server template" className={className}><InviteSkeleton /></InviteBox>;
  if (state === 'expired') {
    return (
      <InviteBox strong title="Invalid server template" className={className}>
        <InviteExpiredIcon />
        <InviteText title="You can ask the owner to make a new one though" titleClass={EXPIRED_TITLE_CLASS} />
      </InviteBox>
    );
  }
  return (
    <InviteBox strong title="Server template" className={className}>
      <div className="flex max-w-full flex-[1000_0_auto] items-center gap-4">
        <svg width={40} height={40} viewBox="0 0 40 40" className="shrink-0 fill-current text-dc-interactive-text" aria-hidden>
          {TEMPLATE_PATHS.map((path) => <path key={path} fillRule="evenodd" clipRule="evenodd" d={path} />)}
        </svg>
        <InviteText title={name}>{usageCount === 0 ? 'Be the first to use this!' : <><strong className="font-semibold">{usageCount.toLocaleString('en-US')}</strong> {usageCount === 1 ? 'person' : 'people'} used this template</>}</InviteText>
      </div>
      <Button variant="success" size="md" onClick={onView}>View Template</Button>
    </InviteBox>
  );
}

const TEMPLATE_PATHS = [
  'M20 4C15.5817 4 12 7.58172 12 12V20C12 24.4183 15.5817 28 20 28H28C32.4183 28 36 24.4183 36 20V12C36 7.58172 32.4183 4 28 4H20ZM19.5962 21.6084C19.5599 21.8126 19.717 22 19.9244 22H20.5806C20.7422 22 20.8806 21.8841 20.9088 21.7249L21.3333 19.3333H25.3333L24.9295 21.6084C24.8932 21.8126 25.0503 22 25.2577 22H25.9139C26.0756 22 26.2139 21.8841 26.2421 21.7249L26.6667 19.3333H29.0533C29.2152 19.3333 29.3537 19.217 29.3816 19.0575L29.4983 18.3908C29.534 18.1868 29.377 18 29.1699 18H26.9L27.6067 14H29.9933C30.1552 14 30.2937 13.8836 30.3216 13.7241L30.4383 13.0575C30.474 12.8535 30.317 12.6667 30.1099 12.6667H27.84L28.2438 10.3916C28.2801 10.1874 28.123 10 27.9156 10H27.2594C27.0977 10 26.9594 10.1159 26.9312 10.2751L26.5067 12.6667H22.5067L22.9105 10.3916C22.9467 10.1874 22.7897 10 22.5823 10H21.926C21.7644 10 21.6261 10.1159 21.5978 10.2751L21.1733 12.6667H18.7867C18.6248 12.6667 18.4863 12.783 18.4584 12.9425L18.3417 13.6092C18.306 13.8132 18.463 14 18.6701 14H20.94L20.2333 18H17.8467C17.6848 18 17.5463 18.1164 17.5184 18.2759L17.4017 18.9425C17.366 19.1465 17.523 19.3333 17.7301 19.3333H20L19.5962 21.6084ZM21.5669 18L22.2736 14H26.2736L25.5669 18H21.5669Z',
  'M9.33335 14.0208C6.11738 16.1734 4 19.8395 4 24C4 30.6274 9.37258 36 16 36C20.1604 36 23.8262 33.8829 25.979 30.6672H24.3268C22.372 33.1055 19.3683 34.6667 16 34.6667C10.109 34.6667 5.33333 29.8911 5.33333 24C5.33333 20.6315 6.89477 17.6277 9.33335 15.6729V14.0208Z',
];
