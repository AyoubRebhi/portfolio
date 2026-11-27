import { Bot, Cloud, Database, LayoutTemplate, Layers, Server, ShieldCheck, Wrench } from 'lucide-react';
import type { IconName } from '../../content/types';

const map = {
  bot: Bot,
  server: Server,
  layout: LayoutTemplate,
  cloud: Cloud,
  database: Database,
  shield: ShieldCheck,
  wrench: Wrench,
  layers: Layers,
} satisfies Record<IconName, unknown>;

export function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  const Cmp = map[name];
  return <Cmp className={className} aria-hidden strokeWidth={1.75} />;
}
