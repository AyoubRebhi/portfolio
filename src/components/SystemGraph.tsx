import { useEffect, useState } from 'react';

/**
 * Hero illustration: the three layers of an AI product — interface, intelligence
 * (an agent graph with retrieval and a validation loop) and infrastructure.
 */
interface GraphNode {
  id: string;
  x: number;
  y: number;
  w: number;
  label: string;
  sub?: string;
  strong?: boolean;
}

const nodes: GraphNode[] = [
  { id: 'ui', x: 120, y: 70, w: 128, label: 'React · Next.js', sub: 'interface' },
  { id: 'api', x: 320, y: 70, w: 112, label: 'FastAPI', sub: 'JWT · REST' },
  { id: 'orch', x: 220, y: 182, w: 136, label: 'LangGraph', sub: 'orchestrator', strong: true },
  { id: 'rag', x: 82, y: 238, w: 112, label: 'Qdrant', sub: 'RAG retrieval' },
  { id: 'llm', x: 358, y: 238, w: 100, label: 'LLM', sub: 'generation' },
  { id: 'val', x: 220, y: 290, w: 124, label: 'Validator', sub: 'plan · build · scan' },
  { id: 'docker', x: 90, y: 384, w: 96, label: 'Docker' },
  { id: 'k8s', x: 220, y: 384, w: 112, label: 'Kubernetes' },
  { id: 'aws', x: 350, y: 384, w: 88, label: 'AWS' },
];

const paths: { id: string; d: string; flow?: boolean }[] = [
  { id: 'p-ui-api', d: 'M184 70 H264', flow: true },
  { id: 'p-api-orch', d: 'M320 90 C320 130 262 138 240 162', flow: true },
  { id: 'p-orch-rag', d: 'M152 188 C118 194 92 204 86 218', flow: true },
  { id: 'p-orch-llm', d: 'M288 188 C322 194 348 204 354 218', flow: true },
  { id: 'p-llm-val', d: 'M358 258 C358 288 320 292 282 290', flow: true },
  { id: 'p-val-orch', d: 'M196 270 C190 244 196 222 204 202' },
  { id: 'p-val-k8s', d: 'M220 310 V369', flow: true },
  { id: 'p-k8s-docker', d: 'M164 384 H138' },
  { id: 'p-k8s-aws', d: 'M276 384 H306' },
];

const layers = [
  { y: 22, h: 96, label: 'INTERFACE' },
  { y: 134, h: 196, label: 'INTELLIGENCE' },
  { y: 346, h: 70, label: 'INFRASTRUCTURE' },
];

export function SystemGraph({ title, description }: { title: string; description: string }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  return (
    <figure className="card relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <span className="font-mono text-[11px] text-muted">ai-product.graph</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-accent-ink">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" aria-hidden />
          running
        </span>
      </div>

      <svg viewBox="0 0 440 430" className="block h-auto w-full" role="img" aria-labelledby="graph-title graph-desc">
        <title id="graph-title">{title}</title>
        <desc id="graph-desc">{description}</desc>

        {layers.map((l) => (
          <g key={l.label}>
            <rect
              x="12"
              y={l.y}
              width="416"
              height={l.h}
              rx="14"
              className="fill-subtle/60 stroke-line"
              strokeDasharray="3 4"
            />
            <text x="24" y={l.y + 16} className="fill-muted font-mono" fontSize="8.5" letterSpacing="1.6">
              {l.label}
            </text>
          </g>
        ))}

        {paths.map((p) => (
          <path
            key={p.id}
            id={p.id}
            d={p.d}
            fill="none"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="4 4"
            className={`${p.flow ? 'stroke-accent/70' : 'stroke-violet/70'} ${animate ? 'animate-dash' : ''}`}
          />
        ))}

        <text x="210" y="240" className="fill-violet font-mono" fontSize="8.5">
          ↺ fix &amp; retry
        </text>

        {animate &&
          paths
            .filter((p) => p.flow)
            .map((p, i) => (
              <circle key={`dot-${p.id}`} r="2.6" className="fill-accent">
                <animateMotion dur="3.2s" begin={`${i * 0.4}s`} repeatCount="indefinite">
                  <mpath href={`#${p.id}`} />
                </animateMotion>
              </circle>
            ))}

        {nodes.map((n) => {
          const h = n.sub ? 40 : 30;
          return (
            <g key={n.id} transform={`translate(${n.x - n.w / 2} ${n.y - h / 2})`}>
              <rect
                width={n.w}
                height={h}
                rx="10"
                strokeWidth="1.2"
                className={n.strong ? 'fill-ink stroke-ink' : 'fill-surface stroke-line'}
              />
              <text
                x={n.w / 2}
                y={n.sub ? 17 : 19}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="600"
                className={n.strong ? 'fill-bg font-sans' : 'fill-ink font-sans'}
              >
                {n.label}
              </text>
              {n.sub && (
                <text
                  x={n.w / 2}
                  y="31"
                  textAnchor="middle"
                  fontSize="8.5"
                  className={`font-mono ${n.strong ? 'fill-accent' : 'fill-muted'}`}
                >
                  {n.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
