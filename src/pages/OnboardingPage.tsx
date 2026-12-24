import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Layers, Mic, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/common/BrandLogo';
import { useApp } from '../context/AppContext';

const STEPS = [
  {
    title: 'Welcome to your intelligent workspace',
    description:
      'AI Whiteboard combines natural conversation with an interactive canvas so complex ideas become immediately clear.',
    icon: Sparkles,
  },
  {
    title: 'Discover voice-driven interaction',
    description:
      'Use your microphone to speak naturally—or type anytime—and watch the assistant reason through your question.',
    icon: Mic,
  },
  {
    title: 'Explore synchronized visual rendering',
    description:
      'As the AI responds, diagrams, flowcharts, and equations appear step by step on your whiteboard, ready for you to edit.',
    icon: Layers,
  },
];

export function OnboardingPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const { completeOnboarding } = useApp();
  const navigate = useNavigate();

  const current = STEPS[stepIndex];
  const Icon = current.icon;

  const finish = () => {
    completeOnboarding();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 sm:p-10 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <BrandLogo size="sm" />
          <button
            onClick={finish}
            className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Skip
          </button>
        </div>

        {/* Progress indicators */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                idx <= stepIndex ? 'bg-[var(--brand-primary)]' : 'bg-[var(--border-color)]'
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={stepIndex}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
            className="space-y-4 min-h-[170px]"
          >
            <div className="w-12 h-12 rounded-2xl bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--brand-primary)]">
              <Icon className="w-6 h-6" />
            </div>
            <h1 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {current.title}
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {current.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 pt-6 border-t border-[var(--border-color)] flex items-center justify-between">
          <button
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            disabled={stepIndex === 0}
            className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {stepIndex < STEPS.length - 1 ? (
            <button
              onClick={() => setStepIndex((i) => i + 1)}
              className="px-5 py-2.5 rounded-lg bg-[var(--brand-primary)] text-white text-sm font-medium hover:opacity-95 inline-flex items-center gap-1.5"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={finish}
              className="px-5 py-2.5 rounded-lg bg-[var(--brand-primary)] text-white text-sm font-medium hover:opacity-95 inline-flex items-center gap-1.5"
            >
              Get started
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
