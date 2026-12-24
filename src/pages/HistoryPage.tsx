import { Clock, Edit2, Layers, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { AppSidebar } from '../components/navigation/AppSidebar';
import { useApp } from '../context/AppContext';

export function HistoryPage() {
  const { sessions, updateSession, deleteSession, addToast } = useApp();
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'title'>('recent');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const filtered = sessions
    .filter((s) => s.title.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) =>
      sortBy === 'title'
        ? a.title.localeCompare(b.title)
        : new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

  const handleRename = (id: string) => {
    const sess = sessions.find((s) => s.id === id);
    if (sess && editTitle.trim()) {
      updateSession({ ...sess, title: editTitle.trim(), updatedAt: new Date().toISOString() });
      addToast({ type: 'success', title: 'Session renamed' });
    }
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex flex-col lg:flex-row">
      <AppSidebar />

      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              Session History
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Reopen any past conversation with its synchronized whiteboard.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sessions..."
                className="pl-9 pr-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--surface)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'recent' | 'title')}
              className="px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--surface)] text-sm text-[var(--text-primary)]"
              aria-label="Sort sessions"
            >
              <option value="recent">Most recent</option>
              <option value="title">Title A–Z</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--surface)] p-12 text-center">
            <p className="text-sm text-[var(--text-secondary)]">No matching sessions found.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((sess) => (
              <div
                key={sess.id}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 flex-1 min-w-0">
                  {editingId === sess.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleRename(sess.id)}
                        className="px-2.5 py-1 rounded border border-[var(--brand-primary)] bg-[var(--bg-primary)] text-sm"
                        autoFocus
                      />
                      <button
                        onClick={() => handleRename(sess.id)}
                        className="px-2.5 py-1 rounded bg-[var(--brand-primary)] text-white text-xs"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <h2 className="font-display font-semibold text-base text-[var(--text-primary)] truncate">
                      {sess.title}
                    </h2>
                  )}

                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono-tech text-[var(--text-secondary)]">
                    <span>{new Date(sess.updatedAt).toLocaleDateString()}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {sess.durationMinutes}m
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" />
                      {sess.elements.length} elements
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    to={`/workspace/${sess.id}`}
                    className="px-3.5 py-1.5 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-medium hover:opacity-90"
                  >
                    Open
                  </Link>
                  <button
                    onClick={() => {
                      setEditingId(sess.id);
                      setEditTitle(sess.title);
                    }}
                    className="p-2 rounded-lg border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    aria-label="Rename session"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteTargetId(sess.id)}
                    className="p-2 rounded-lg border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--error)]"
                    aria-label="Delete session"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <ConfirmModal
        open={deleteTargetId !== null}
        title="Delete session?"
        description="This will permanently remove the session transcript and its whiteboard state from local storage."
        confirmLabel="Delete"
        danger
        onConfirm={() => {
          if (deleteTargetId) deleteSession(deleteTargetId);
          setDeleteTargetId(null);
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
}
