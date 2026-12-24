import { ArrowRight, Clock, Layers, Plus, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppSidebar } from '../components/navigation/AppSidebar';
import { QUICK_START_PROMPTS } from '../data/demoData';
import { useApp } from '../context/AppContext';

export function DashboardPage() {
  const { sessions, savedBoards, createSession } = useApp();
  const navigate = useNavigate();

  const handleStartPrompt = (title: string, prompt: string) => {
    const sess = createSession(title, prompt);
    navigate(`/workspace/${sess.id}`, { state: { initialPrompt: prompt } });
  };

  const handleNewSession = () => {
    const sess = createSession('New Visual Session');
    navigate(`/workspace/${sess.id}`);
  };

  const totalElements = sessions.reduce((acc, s) => acc + s.elements.length, 0);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex flex-col lg:flex-row">
      <AppSidebar />

      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto space-y-10">
        {/* Greeting & Primary CTA */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] tracking-tight">
              Good morning. What would you like to explore today?
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Start a conversation and turn complex ideas into clear visual understanding.
            </p>
          </div>
          <button
            onClick={handleNewSession}
            className="px-5 py-3 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-medium hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2 shrink-0"
          >
            <Plus className="w-4 h-4" />
            Start new session
          </button>
        </section>

        {/* Workspace Activity */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-5">
            <span className="font-mono-tech text-xs text-[var(--text-secondary)] uppercase">
              Total Sessions
            </span>
            <p className="mt-2 font-display text-3xl font-semibold text-[var(--text-primary)]">
              {sessions.length}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-5">
            <span className="font-mono-tech text-xs text-[var(--text-secondary)] uppercase">
              Visual Boards Created
            </span>
            <p className="mt-2 font-display text-3xl font-semibold text-[var(--text-primary)]">
              {savedBoards.length}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-5">
            <span className="font-mono-tech text-xs text-[var(--text-secondary)] uppercase">
              Diagram Elements
            </span>
            <p className="mt-2 font-display text-3xl font-semibold text-[var(--text-primary)]">
              {totalElements}
            </p>
          </div>
        </section>

        {/* Quick-Start Prompts */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Quick-start prompts
            </h2>
            <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
              Click to launch
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_START_PROMPTS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleStartPrompt(item.title, item.prompt)}
                className="text-left rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-4 hover:border-[var(--brand-primary)] transition-colors group flex flex-col justify-between min-h-[120px]"
              >
                <span className="font-mono-tech text-[11px] text-[var(--brand-primary)]">
                  {item.category}
                </span>
                <div className="mt-3 flex items-end justify-between gap-2">
                  <p className="text-sm font-medium text-[var(--text-primary)] leading-snug">
                    {item.title}
                  </p>
                  <Sparkles className="w-4 h-4 text-[var(--accent)] shrink-0 opacity-70 group-hover:opacity-100" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Recent Sessions */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Recent sessions
            </h2>
            <Link
              to="/history"
              className="text-xs font-medium text-[var(--brand-primary)] hover:underline inline-flex items-center gap-1"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sessions.slice(0, 4).map((sess) => (
              <div
                key={sess.id}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-4 hover:border-[var(--brand-secondary)] transition-colors"
              >
                <div>
                  <h3 className="font-display font-semibold text-base text-[var(--text-primary)]">
                    {sess.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-2">
                    {sess.summary || 'Interactive voice and whiteboard session.'}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[var(--border-color)]">
                  <div className="flex items-center gap-4 text-xs font-mono-tech text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {sess.durationMinutes}m
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" />
                      {sess.elements.length} elements
                    </span>
                  </div>
                  <Link
                    to={`/workspace/${sess.id}`}
                    className="px-3 py-1.5 rounded-lg bg-[var(--bg-secondary)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--brand-primary)] hover:text-white transition-colors"
                  >
                    Open
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
