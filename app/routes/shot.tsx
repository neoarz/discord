import { Suspense } from 'react';
import { useSearchParams } from 'react-router';
import { cn } from '#utils';
import { drawExample, messageBackgroundClass } from '~/examples';
import type { Route } from './+types/shot';

export const meta = () => [{ title: 'Discord' }];

export default function ShotPage({ params }: Route.ComponentProps) {
  const [searchParams] = useSearchParams();
  const name = `${params.component}/${params.example}`;
  const example = drawExample(name);
  if (!example) return <p data-discord-missing="">No example named {params.component}/{params.example}.</p>;
  return <div className="min-h-screen min-w-fit bg-dc-background-base-lower" data-discord-theme={searchParams.get('theme') ?? 'ash'}><Suspense><div data-discord-frame="" className={cn('flow-root w-fit', messageBackgroundClass(name))}>{example}</div></Suspense></div>;
}
