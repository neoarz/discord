import { Icon } from '#components/icon';

export interface MessagePublishHintProps {
  /** Called by Publish, by the close button, and by "Don't show again". */
  onAction?: (action: 'publish' | 'dismiss' | 'never') => void;
}

export function MessagePublishHint({ onAction }: MessagePublishHintProps) {
  return (
    <div className="flex flex-wrap items-center text-[14px]/[18px]">
      <div className="mr-4 flex shrink-0 items-center gap-2 rounded-[8px] bg-dc-background-base-lower p-2">
        <Icon name="announcements" size={16} className="shrink-0 text-dc-text-muted" />
        <span className="text-[12px]/[16px] font-medium text-dc-text">Share with your followers!</span>
        <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-brand" onClick={() => onAction?.('publish')}>Publish</button>
        <button type="button" aria-label="Close" className="dc-focus-ring cursor-pointer rounded-full text-dc-icon-muted hover:text-dc-interactive-text-hover active:text-dc-interactive-text-active" onClick={() => onAction?.('dismiss')}><Icon name="circle-x" size={16} /></button>
      </div>
      <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] leading-6 text-dc-text-muted transition-colors duration-200 ease-linear hover:text-dc-text" onClick={() => onAction?.('never')}>Don&apos;t show again</button>
    </div>
  );
}
