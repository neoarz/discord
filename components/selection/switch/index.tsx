import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';

export interface SwitchProps extends Omit<ComponentProps<'input'>, 'type'> {
  /** Smaller text under the label. */
  description?: ReactNode;
  /** Draws a cross or a check in the handle. In Discord this is an accessibility setting that is off at first. */
  showIcons?: boolean;
}

/** Each path turns from a line of the cross into a dash and then into a line of the check. */
const ICON_CLASSES = [
  '[d:path("M4.10585_5.3837L5.37864_4.11091L11.884_10.61632L10.6112_11.88912L4.10585_5.3837Z")] group-has-checked/switch:[d:path("M6.31649_11.88304L5.0437_10.61032L11.44792_4.20604L12.72072_5.47883L6.31649_11.88304Z")]',
  '[d:path("M10.61632_4.11091L11.88912_5.3837L5.3837_11.88912L4.11091_10.61632L10.61632_4.11091Z")] group-has-checked/switch:[d:path("M3.26914_8.87224L4.54194_7.59943L7.5588_10.61632L6.28601_11.88912L3.26914_8.87224Z")]',
] as const;
const ICON_ANIMATIONS = [
  'animate-[dc-switch-line-1-off_0.3s_linear] group-has-checked/switch:animate-[dc-switch-line-1-on_0.3s_linear]',
  'animate-[dc-switch-line-2-off_0.3s_linear] group-has-checked/switch:animate-[dc-switch-line-2-on_0.3s_linear]',
] as const;

/** A native checkbox drawn as a switch: use `defaultChecked`, or `checked` with `onChange`. Children are the label on its left. */
export function Switch({ description, showIcons, children, className, onChange, ...props }: SwitchProps) {
  const labelId = useId();
  const descriptionId = useId();
  const [isTouched, setIsTouched] = useState(false);
  const hasLabel = Boolean(children) || children === 0;
  const hasText = hasLabel || Boolean(description);
  return (
    <label className={cn('group/switch relative cursor-pointer has-disabled:cursor-not-allowed', hasText ? 'flex w-full justify-between gap-6 font-dc' : 'block w-fit', hasText && !description && 'items-center', className)}>
      {hasText && (
        <span className="flex min-w-0 flex-col gap-1 group-has-disabled/switch:opacity-50">
          {hasLabel && <span id={labelId} className="text-[16px]/[20px] font-medium text-dc-text-strong">{children}</span>}
          {description && <span id={descriptionId} className="max-w-[70ch] text-[14px]/[18px] text-dc-text-subtle">{description}</span>}
        </span>
      )}
      <input
        type="checkbox"
        role="switch"
        className="peer sr-only"
        aria-labelledby={hasLabel && !props['aria-label'] ? labelId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        {...props}
        onChange={(event) => {
          setIsTouched(true);
          onChange?.(event);
        }}
      />
      <span
        className={cn(
          'relative block h-6 w-12 shrink-0 rounded-[16px] border border-dc-switch-border bg-dc-switch-background peer-disabled:opacity-50',
          'peer-checked:border-dc-checkbox-border-selected peer-checked:bg-dc-background-brand peer-focus-visible:outline-4 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-dc-focus-ring',
          'peer-enabled:peer-not-checked:group-hover/switch:border-dc-switch-border-hover peer-enabled:peer-checked:group-hover/switch:bg-dc-control-primary-background-hover peer-enabled:peer-checked:group-active/switch:bg-dc-switch-background-active',
          isTouched && 'animate-[dc-switch-off_0.3s_linear] group-has-checked/switch:animate-[dc-switch-on_0.3s_linear]',
        )}
      >
        <svg className="absolute -top-px left-0 transition-transform delay-120 duration-60 ease-linear group-has-checked/switch:translate-x-[23px]" width={24} height={24} viewBox="0 0 24 24" aria-hidden>
          <rect
            x={4}
            y={4}
            width={16}
            height={16}
            rx={8}
            className={cn(
              'fill-dc-switch-thumb-background group-has-checked/switch:fill-white group-[:active:not(:has(:disabled))]/switch:[height:10px] group-[:active:not(:has(:disabled))]/switch:[rx:5px] group-[:active:not(:has(:disabled))]/switch:[y:7px]',
              isTouched && 'animate-dc-thumb-off group-has-checked/switch:animate-dc-thumb-on',
            )}
          />
          {showIcons && (
            <g transform="translate(4 4)" className="fill-dc-switch-thumb-icon group-has-checked/switch:fill-dc-background-brand">
              {ICON_CLASSES.map((line, index) => <path key={line} className={cn(line, isTouched && ICON_ANIMATIONS[index])} />)}
            </g>
          )}
        </svg>
      </span>
    </label>
  );
}
