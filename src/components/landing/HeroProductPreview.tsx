import { motion } from 'framer-motion';
import { Mic, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export function HeroProductPreview() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const stepLabels = [
    'Listening: "Explain how a neural network works"',
    'Mapping Input Layer → Hidden Layers',
    'Drawing Weighted Connections',
    'Synchronized Visual Ready',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] shadow-[0_20px_50px_-20px_rgba(32,44,42,0.16)] overflow-hidden"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/60">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B55D4C]/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#C6A77B]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#526C60]/80" />
          <span className="ml-2 font-mono-tech text-[11px] text-[var(--text-secondary)]">
            Neural Network — Live Session
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[var(--brand-primary)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4A7C59] animate-pulse" />
          Synced
        </div>
      </div>

      {/* Split preview: Whiteboard + Voice/AI */}
      <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[290px]">
        {/* Mini Whiteboard */}
        <div className="sm:col-span-7 p-4 whiteboard-grid relative flex flex-col justify-between border-b sm:border-b-0 sm:border-r border-[var(--border-color)]">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
              Interactive Canvas
            </span>
            <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-[var(--bg-secondary)] text-[var(--text-primary)]">
              {stepLabels[step]}
            </span>
          </div>

          <svg viewBox="0 0 360 170" className="w-full h-40 my-2" aria-label="Neural network preview diagram">
            {/* Connectors */}
            <motion.line
              x1="92"
              y1="85"
              x2="158"
              y2="50"
              stroke="#819687"
              strokeWidth="1.75"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: step >= 1 ? 1 : 0.2, opacity: step >= 1 ? 1 : 0.25 }}
              transition={{ duration: 0.4 }}
            />
            <motion.line
              x1="92"
              y1="85"
              x2="158"
              y2="120"
              stroke="#819687"
              strokeWidth="1.75"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: step >= 1 ? 1 : 0.2, opacity: step >= 1 ? 1 : 0.25 }}
              transition={{ duration: 0.4 }}
            />
            <motion.line
              x1="238"
              y1="50"
              x2="288"
              y2="85"
              stroke="#819687"
              strokeWidth="1.75"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: step >= 2 ? 1 : 0.2, opacity: step >= 2 ? 1 : 0.25 }}
              transition={{ duration: 0.4 }}
            />
            <motion.line
              x1="238"
              y1="120"
              x2="288"
              y2="85"
              stroke="#819687"
              strokeWidth="1.75"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: step >= 2 ? 1 : 0.2, opacity: step >= 2 ? 1 : 0.25 }}
              transition={{ duration: 0.4 }}
            />

            {/* Input node */}
            <g>
              <rect
                x="14"
                y="65"
                width="78"
                height="40"
                rx="8"
                fill="#FFFFFF"
                stroke={step === 0 ? '#C6A77B' : '#526C60'}
                strokeWidth={step === 0 ? 2 : 1.5}
              />
              <text x="53" y="89" textAnchor="middle" fontSize="11" fontWeight="600" fill="#202C2A">
                Input
              </text>
            </g>

            {/* Hidden nodes */}
            <g opacity={step >= 1 ? 1 : 0.4}>
              <rect
                x="158"
                y="30"
                width="80"
                height="38"
                rx="8"
                fill="#EEEDE6"
                stroke={step === 1 ? '#C6A77B' : '#526C60'}
                strokeWidth={step === 1 ? 2 : 1.5}
              />
              <text x="198" y="53" textAnchor="middle" fontSize="11" fontWeight="600" fill="#202C2A">
                Hidden 1
              </text>

              <rect
                x="158"
                y="102"
                width="80"
                height="38"
                rx="8"
                fill="#EEEDE6"
                stroke={step === 1 ? '#C6A77B' : '#526C60'}
                strokeWidth={step === 1 ? 2 : 1.5}
              />
              <text x="198" y="125" textAnchor="middle" fontSize="11" fontWeight="600" fill="#202C2A">
                Hidden 2
              </text>
            </g>

            {/* Output node */}
            <g opacity={step >= 2 ? 1 : 0.4}>
              <rect
                x="288"
                y="65"
                width="62"
                height="40"
                rx="8"
                fill="#FFFFFF"
                stroke={step >= 2 ? '#C6A77B' : '#526C60'}
                strokeWidth={step >= 2 ? 2 : 1.5}
              />
              <text x="319" y="89" textAnchor="middle" fontSize="11" fontWeight="600" fill="#202C2A">
                Output
              </text>
            </g>
          </svg>
        </div>

        {/* Mini Voice + AI Panel */}
        <div className="sm:col-span-5 p-4 flex flex-col justify-between bg-[var(--bg-primary)]/50">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--brand-primary)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Reasoning</span>
            </div>
            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border-color)] p-3 text-xs text-[var(--text-primary)] leading-relaxed">
              “A neural network passes input features through weighted hidden layers to extract patterns and generate a prediction.”
            </div>
          </div>

          {/* Animated voice waveform */}
          <div className="mt-4 pt-3 border-t border-[var(--border-color)] flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--brand-primary)] text-white flex items-center justify-center shrink-0">
              <Mic className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1 h-6 flex-1" aria-hidden="true">
              {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45, 0.75, 0.5].map((h, i) => (
                <motion.span
                  key={i}
                  className="w-1 rounded-full bg-[var(--brand-primary)]"
                  animate={{ height: [`${h * 10}px`, `${h * 22}px`, `${h * 10}px`] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.08 }}
                />
              ))}
            </div>
            <span className="font-mono-tech text-[10px] text-[var(--text-secondary)]">00:14</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
