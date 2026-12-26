import { Suspense } from 'react';
import { useSearchParams } from 'react-router';
import { drawExample } from '~/examples';
import type { Route } from './+types/shot';

export default function ShotPage({ params }: Route.ComponentProps) {
  const [searchParams] = useSearchParams();
  const example = drawExample(`${params.component}/${params.example}`);
  if (!example) return <p data-discord-missing="">No example named {params.component}/{params.example}.</p>;
  return <div className="min-h-screen min-w-fit bg-dc-background-base-lower" data-discord-theme={searchParams.get('theme') ?? 'ash'}><Suspense><div data-discord-frame="" className="flow-root w-fit">{example}</div></Suspense></div>;
}
