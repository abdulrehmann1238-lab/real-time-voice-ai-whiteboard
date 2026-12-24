import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Brain,
  GitBranch,
  History,
  Layers,
  Lightbulb,
  Menu,
  MessageSquare,
  Mic,
  Microscope,
  Presentation,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/common/BrandLogo';
import { HeroProductPreview } from '../components/landing/HeroProductPreview';
import { InteractiveDemo } from '../components/landing/InteractiveDemo';
import { PRODUCT_NAME } from '../data/demoData';
import { useApp } from '../context/AppContext';

export function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, addToast } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleStart = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/signup');
    }
  };

  const navLinks = [
    { label: 'Product', href: '#product' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Features', href: '#features' },
    { label: 'Use cases', href: '#use-cases' },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Sticky Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-[var(--bg-primary)]/95 backdrop-blur-sm border-b border-[var(--border-color)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" aria-label={PRODUCT_NAME}>
            <BrandLogo />
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to={user ? '/dashboard' : '/login'}
              className="px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] rounded-lg transition-colors"
            >
              {user ? 'Dashboard' : 'Sign in'}
            </Link>
            <button
              onClick={handleStart}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-[var(--brand-primary)] text-white hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
            >
              Start creating
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[var(--border-color)] bg-[var(--surface)] px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-[var(--border-color)] flex flex-col gap-2">
              <Link
                to={user ? '/dashboard' : '/login'}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 text-center text-sm font-medium rounded-lg border border-[var(--border-color)]"
              >
                {user ? 'Dashboard' : 'Sign in'}
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleStart();
                }}
                className="w-full py-2.5 text-center text-sm font-medium rounded-lg bg-[var(--brand-primary)] text-white"
              >
                Start creating
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="product" className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
        {/* Subtle interconnected SVG nodes background */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
          aria-hidden="true"
        >
          <defs>
            <pattern id="hero-dots" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#819687" opacity="0.35" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-dots)" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-mono-tech text-[var(--brand-primary)]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Multimodal Voice + Visual Workspace</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-[var(--text-primary)] leading-[1.1]">
                Your thoughts deserve more than a conversation.
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-xl">
                Meet an intelligent voice-driven workspace that transforms natural conversations into
                visual understanding. Speak, explore ideas, solve problems, and watch your thoughts
                take shape in real time.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  onClick={handleStart}
                  className="px-6 py-3.5 rounded-xl bg-[var(--brand-primary)] text-white font-medium text-sm hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2 shadow-sm"
                >
                  Start a conversation
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#live-demo"
                  className="px-6 py-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] text-[var(--text-primary)] font-medium text-sm hover:bg-[var(--bg-secondary)] transition-colors text-center"
                >
                  Explore the workspace
                </a>
              </div>

              <p className="font-mono-tech text-xs text-[var(--text-secondary)]">
                Voice-first intelligence. Visual thinking. One seamless workspace.
              </p>
            </motion.div>

            <div className="lg:col-span-6">
              <HeroProductPreview />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-[var(--bg-secondary)]/60 border-y border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--brand-primary)]">
              How it works
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              From spoken question to structured clarity.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: '01',
                title: 'Speak naturally.',
                desc: 'Communicate with the AI through a natural voice interface or type seamlessly.',
                icon: Mic,
              },
              {
                num: '02',
                title: 'Think intelligently.',
                desc: 'The AI interprets questions, structures information, and generates contextual explanations.',
                icon: Brain,
              },
              {
                num: '03',
                title: 'Visualize instantly.',
                desc: 'Watch your ideas transform into diagrams, equations, and visual representations.',
                icon: Layers,
              },
            ].map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                className="rounded-2xl bg-[var(--surface)] border border-[var(--border-color)] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono-tech text-xs text-[var(--accent)] font-semibold">
                      {item.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--brand-primary)]">
                      <item.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--brand-primary)]">
              Capabilities
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              Designed for synchronized thinking.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Mic,
                title: 'Natural voice conversations',
                desc: 'Speak freely with live listening indicators, browser speech recognition, and optional voice playback.',
                tag: 'Web Speech API',
              },
              {
                icon: Brain,
                title: 'Context-aware AI reasoning',
                desc: 'Maintains conversational context so follow-up questions refine and expand your existing board.',
                tag: 'Contextual Engine',
              },
              {
                icon: Layers,
                title: 'Synchronized whiteboard rendering',
                desc: 'Every explanation triggers progressive node and connector creation in real time.',
                tag: 'Live Sync',
              },
              {
                icon: GitBranch,
                title: 'Dynamic diagram generation',
                desc: 'Built-in templates for neural networks, blockchains, photosynthesis, and custom flowcharts.',
                tag: 'Programmatic SVG',
              },
              {
                icon: MessageSquare,
                title: 'Interactive visual explanations',
                desc: 'Select, drag, recolor, resize, or annotate any AI-generated element directly on the canvas.',
                tag: 'Direct Manipulation',
              },
              {
                icon: History,
                title: 'Session continuity and history',
                desc: 'Reopen past explorations with both the full conversation transcript and whiteboard state intact.',
                tag: 'Local Persistence',
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 hover:border-[var(--brand-secondary)] transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--brand-primary)]">
                    <feat.icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono-tech text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-color)]">
                    {feat.tag}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Product Demonstration */}
      <section id="live-demo" className="py-20 bg-[var(--bg-secondary)]/50 border-y border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--brand-primary)]">
              Interactive Demonstration
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              Watch conversation become architecture.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
              Select a prompt below to see how {PRODUCT_NAME} reasons and renders synchronized diagrams step by step.
            </p>
          </div>

          <InteractiveDemo />
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--brand-primary)]">
              Use Cases
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              Built for deep understanding across disciplines.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, title: 'Education', desc: 'Turn abstract lectures into clear, step-by-step visual lessons.' },
              { icon: Presentation, title: 'Technical explanations', desc: 'Map system architectures, APIs, and data flows while speaking.' },
              { icon: Microscope, title: 'Research', desc: 'Synthesize literature and conceptual models on an infinite canvas.' },
              { icon: Lightbulb, title: 'Brainstorming', desc: 'Capture rapid voice ideas and organize them into structured nodes.' },
              { icon: Brain, title: 'Complex problem-solving', desc: 'Break multi-variable problems into inspectable decision trees.' },
              { icon: Sparkles, title: 'Visual learning', desc: 'Combine auditory explanations with spatial diagrams for retention.' },
            ].map((uc) => (
              <div
                key={uc.title}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-5 flex items-start gap-4"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--brand-primary)] shrink-0">
                  <uc.icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-base text-[var(--text-primary)]">
                    {uc.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{uc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
            Start with a question. Discover a clearer way to think.
          </h2>
          <p className="text-base text-[var(--text-secondary)]">
            Enter the interactive workspace—no API keys or external setup required.
          </p>
          <div>
            <button
              onClick={handleStart}
              className="px-7 py-3.5 rounded-xl bg-[var(--brand-primary)] text-white font-medium text-sm hover:opacity-95 transition-opacity inline-flex items-center gap-2 shadow-sm"
            >
              Enter your workspace
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Deep Forest-Green Footer */}
      <footer className="bg-[#202C2A] text-[#F6F5F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-4 space-y-4">
              <BrandLogo lightText />
              <p className="text-sm text-[#9BA39C] leading-relaxed max-w-xs">
                An intelligent voice-driven workspace that transforms natural conversations into synchronized visual understanding.
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[#C6A77B]">Product</h4>
              <ul className="space-y-2 text-sm text-[#9BA39C]">
                <li><a href="#product" className="hover:text-white transition-colors">Overview</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How it works</a></li>
                <li><a href="#live-demo" className="hover:text-white transition-colors">Live demo</a></li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[#C6A77B]">Features</h4>
              <ul className="space-y-2 text-sm text-[#9BA39C]">
                <li><a href="#features" className="hover:text-white transition-colors">Voice AI</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Whiteboard</a></li>
                <li><a href="#use-cases" className="hover:text-white transition-colors">Use cases</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[#C6A77B]">Contact</h4>
              <p className="text-sm text-[#9BA39C]">hello@aiwhiteboard.demo</p>
              <div className="flex items-center gap-4 pt-1 text-sm text-[#9BA39C]">
                <button
                  onClick={() => addToast({ type: 'info', title: 'Privacy Policy', description: 'All demo data is stored locally in your browser.' })}
                  className="hover:text-white transition-colors"
                >
                  Privacy policy
                </button>
                <button
                  onClick={() => addToast({ type: 'info', title: 'Terms of Service', description: 'Frontend prototype demonstration.' })}
                  className="hover:text-white transition-colors"
                >
                  Terms of service
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9BA39C]">
            <p>© {new Date().getFullYear()} {PRODUCT_NAME}. All rights reserved.</p>
            <p className="font-display text-sm text-[#F6F5F0]">Built for the way humans think.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
