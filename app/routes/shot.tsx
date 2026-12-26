import { Suspense } from 'react';
import { useSearchParams } from 'react-router';
import { examples } from '~/examples';
import type { Route } from './+types/shot';

export default function ShotPage({ params }: Route.ComponentProps) {
  const [searchParams] = useSearchParams();
  const found = examples.find(({ component, name }) => component === params.component && name === params.example);
  if (!found) return <p data-discord-missing="">No example named {params.component}/{params.example}.</p>;
  return <div className="min-h-screen min-w-fit bg-dc-background-base-lower" data-discord-theme={searchParams.get('theme') ?? 'ash'}><Suspense><div data-discord-frame="" className="flow-root w-fit"><found.Example /></div></Suspense></div>;
}
