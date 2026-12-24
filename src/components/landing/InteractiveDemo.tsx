import { motion } from 'framer-motion';
import { Loader2, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildDiagramTemplate } from '../../services/diagramRenderer';

const DEMO_PROMPTS = [
  {
    id: 'blockchain',
    label: 'Explain how blockchain works',
    topic: 'blockchain',
    response:
      'Transactions are bundled into a Block, hashed with SHA-256, and linked to the previous block—creating a tamper-evident, immutable chain.',
  },
  {
    id: 'neural',
    label: 'Visualize a neural network',
    topic: 'neural network',
    response:
      'Input features flow through weighted Hidden Layers with ReLU activations, transforming raw data into an Output Layer prediction.',
  },
  {
    id: 'photosynthesis',
    label: 'Explain photosynthesis',
    topic: 'photosynthesis',
    response:
      'Chloroplasts combine Sunlight, Water (H₂O), and Carbon Dioxide (CO₂) to synthesize Glucose (C₆H₁₂O₆) and release Oxygen (O₂).',
  },
];

export function InteractiveDemo() {
  const [selectedId, setSelectedId] = useState(DEMO_PROMPTS[0].id);
  const [thinking, setThinking] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState(3);

  const activePrompt = DEMO_PROMPTS.find((p) => p.id === selectedId) || DEMO_PROMPTS[0];
  const template = buildDiagramTemplate(activePrompt.topic);

  useEffect(() => {
    setThinking(true);
    setVisibleSteps(0);
    const t0 = setTimeout(() => {
      setThinking(false);
      setVisibleSteps(1);
    }, 450);
    const t1 = setTimeout(() => setVisibleSteps(2), 900);
    const t2 = setTimeout(() => setVisibleSteps(3), 1350);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [selectedId]);

  const renderedElements = template.steps.slice(0, visibleSteps).flatMap((s) => s.elements);
  const highlightedIds =
    visibleSteps > 0 ? template.steps[visibleSteps - 1]?.highlightIds ?? [] : [];

  const nodes = renderedElements.filter((e) => e.type !== 'connector');
  const connectors = renderedElements.filter((e) => e.type === 'connector');

  return (
    <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] shadow-sm overflow-hidden">
      {/* Prompt selector */}
      <div className="p-4 sm:p-5 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/50 flex flex-wrap items-center gap-2.5">
        <span className="font-mono-tech text-xs text-[var(--text-secondary)] mr-2">
          Try a prompt:
        </span>
        {DEMO_PROMPTS.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              selectedId === item.id
                ? 'bg-[var(--brand-primary)] text-white shadow-xs'
                : 'bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border-color)] hover:border-[var(--brand-secondary)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Synchronized Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* AI Conversation side */}
        <div className="lg:col-span-4 p-6 border-b lg:border-b-0 lg:border-r border-[var(--border-color)] flex flex-col justify-between bg-[var(--bg-primary)]/40">
          <div className="space-y-4">
            <div className="rounded-xl bg-[var(--bg-secondary)] p-3.5 text-sm text-[var(--text-primary)]">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-secondary)] block mb-1">
                You asked
              </span>
              {activePrompt.label}
            </div>

            {thinking ? (
              <div className="flex items-center gap-2 text-sm text-[var(--brand-primary)] py-3">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Reasoning & structuring diagram...</span>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl bg-[var(--surface)] border border-[var(--border-color)] p-4 text-sm text-[var(--text-primary)] leading-relaxed"
              >
                <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--brand-primary)] mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Whiteboard (Simulated)</span>
                </div>
                {activePrompt.response}
              </motion.div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border-color)] flex items-center justify-between text-xs font-mono-tech text-[var(--text-secondary)]">
            <span>Step {visibleSteps} of {template.steps.length}</span>
            <span>{visibleSteps === template.steps.length ? 'Complete' : 'Rendering...'}</span>
          </div>
        </div>

        {/* Whiteboard side */}
        <div className="lg:col-span-8 p-4 sm:p-6 whiteboard-grid min-h-[300px] flex items-center justify-center overflow-x-auto">
          <svg
            viewBox="0 0 800 360"
            className="w-full max-w-3xl h-auto"
            aria-label={`Interactive diagram for ${template.title}`}
          >
            <defs>
              <marker
                id="demo-arrow"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto"
              >
                <path d="M0,0 L8,4 L0,8 Z" fill="#819687" />
              </marker>
            </defs>

            {connectors.map((conn) => {
              const from = nodes.find((n) => n.id === conn.fromId);
              const to = nodes.find((n) => n.id === conn.toId);
              if (!from || !to) return null;
              const x1 = from.x + from.width;
              const y1 = from.y + from.height / 2;
              const x2 = to.x;
              const y2 = to.y + to.height / 2;
              return (
                <motion.line
                  key={conn.id}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#819687"
                  strokeWidth="2"
                  markerEnd="url(#demo-arrow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.35 }}
                />
              );
            })}

            {nodes.map((node) => {
              const isHighlighted = highlightedIds.includes(node.id);
              return (
                <motion.g
                  key={node.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.width}
                    height={node.height}
                    rx="10"
                    fill={node.fill || '#FFFFFF'}
                    stroke={isHighlighted ? '#C6A77B' : node.stroke || '#526C60'}
                    strokeWidth={isHighlighted ? 2.5 : 1.5}
                  />
                  <text
                    x={node.x + node.width / 2}
                    y={node.y + (node.sublabel ? 24 : node.height / 2 + 4)}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="600"
                    fill="#202C2A"
                  >
                    {node.text}
                  </text>
                  {node.sublabel && (
                    <text
                      x={node.x + node.width / 2}
                      y={node.y + 42}
                      textAnchor="middle"
                      fontSize="10.5"
                      fill="#777C75"
                    >
                      {node.sublabel}
                    </text>
                  )}
                </motion.g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
