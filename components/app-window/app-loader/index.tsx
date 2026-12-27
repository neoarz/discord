import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon } from '#components/icon';
import appLoaderLightImage from '#assets/app-loader-light.png';
import appLoaderImage from '#assets/app-loader.png';
import appLoaderMoving from '#assets/app-loader-moving.webp';
import appLoaderMovingLight from '#assets/app-loader-moving-light.webp';
import crashedImage from '#assets/crashed.svg';

const STATUS_ICON = 'M6.99471698,9.67522659 C8.47108874,9.67522659 9.66792453,8.47748685 9.66792453,7 C9.66792453,5.52251315 8.47108874,4.32477341 6.99471698,4.32477341 C5.51834522,4.32477341 4.32150943,5.52251315 4.32150943,7 C4.32150943,8.47748685 5.51834522,9.67522659 6.99471698,9.67522659 Z M6.99471698,2.67522659 C8.18867925,2.67522659 9.26641509,3.16163142 10.0483019,3.94410876 L11.9396226,2.05135952 C10.6822642,0.782477341 8.92830189,0 6.99471698,0 C3.12754717,0 0,3.14048338 0,7 L2.67320755,7 C2.67320755,4.6102719 4.60679245,2.67522659 6.99471698,2.67522659 Z M11.3267925,7 C11.3267925,9.3897281 9.39320755,11.3247734 7.00528302,11.3247734 C5.81132075,11.3247734 4.73358491,10.8383686 3.94113208,10.0558912 L2.04981132,11.9486405 C3.31773585,13.2175227 5.06113208,14 6.99471698,14 C10.8618868,14 14,10.8595166 14,7 L11.3267925,7 Z';

export interface AppLoaderProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** The name of an outage. It takes the place of "Did you know". */
  title?: string;
  /** Shows links to get help at the bottom. Discord does this after ten seconds. */
  showProblems?: boolean;
  /** The tip under "Did you know", or more about the outage when `title` is set. */
  children?: ReactNode;
}

/** Fills its parent. Set the size with `className`. */
export function AppLoader({ title, showProblems, className, children, ...props }: AppLoaderProps) {
  return (
    <div className={cn('relative flex h-full items-center justify-center overflow-hidden bg-dc-background-base-lowest font-dc text-dc-text', className)} {...props}>
      <div className="text-center">
        <picture className="dc-light:hidden">
          <source media="(prefers-reduced-motion: reduce)" srcSet={appLoaderImage} />
          <img className="mx-auto size-50" src={appLoaderMoving} alt="" />
        </picture>
        <picture className="hidden dc-light:block">
          <source media="(prefers-reduced-motion: reduce)" srcSet={appLoaderLightImage} />
          <img className="mx-auto size-50" src={appLoaderMovingLight} alt="" />
        </picture>
        <div className="relative -top-5 mt-[3px]">
          {title ? (
            <>
              <h1 className="mx-auto mb-2.5 max-w-[600px] text-[16px]/[20px] font-medium text-dc-text-strong italic">{title}</h1>
              <p className="mx-auto max-w-[600px] text-[14px]/[16px] font-medium">{children}</p>
            </>
          ) : (
            <>
              <h1 className="mx-auto mb-2 max-w-75 text-[16px]/[1.3333333] font-medium text-dc-text-subtle">Did you know</h1>
              <p className="mx-auto max-w-75 text-[16px]/[20px]">{children}</p>
            </>
          )}
        </div>
      </div>
      {showProblems && (
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-8">
          <p className="mb-2 text-[14px] leading-none">Connection problems? Let us know!</p>
          <div className="pl-1.5 text-[16px]/[16px] font-medium text-dc-text-link">
            <a href="https://twitter.com/discord_support" target="_blank" rel="noreferrer" className="dc-focus-ring rounded-[4px] hover:underline hover:opacity-80"><Icon name="x-neutral" size={16} className="mr-1 inline-block align-middle text-dc-text-link" />Tweet Us</a>
            <a href="https://discordstatus.com" target="_blank" rel="noreferrer" className="dc-focus-ring ml-[26px] rounded-[4px] hover:underline hover:opacity-80">
              <svg width="16" height="16" viewBox="0 0 14 14" aria-hidden className="mr-1 inline-block align-middle text-dc-text-link"><path fill="currentColor" d={STATUS_ICON} /></svg>
              Server Status
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export interface AppLoaderCrashProps extends ComponentProps<'div'> {
  /** Called by the button "Reload". */
  onReload?: () => void;
}

export function AppLoaderCrash({ onReload, className, ...props }: AppLoaderCrashProps) {
  return (
    <div className={cn('flex h-full flex-col items-center justify-center bg-dc-background-base-lower font-dc text-dc-text', className)} {...props}>
      <div className="mb-10 text-[16px]/[16px]">
        <img className="inline h-48 w-72 object-contain align-baseline" src={crashedImage} alt="" />
      </div>
      <div className="mb-5 w-110 text-center">
        <h1 className="mb-6 text-[24px]/[8px] font-semibold text-dc-text-strong">Well, this is awkward</h1>
        <p className="text-[16px]/[16px] text-dc-text-muted">Looks like Discord has crashed unexpectedly....</p>
        <p className="mt-3.5 text-[16px]/[16px] text-dc-text-muted">We&apos;ve tracked the error and will get right on it.</p>
      </div>
      <Button variant="primary" size="md" onClick={onReload}>Reload</Button>
    </div>
  );
}
