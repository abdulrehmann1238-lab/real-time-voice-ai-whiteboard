import { Edit2, ExternalLink, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { AppSidebar } from '../components/navigation/AppSidebar';
import { useApp } from '../context/AppContext';

export function SavedBoardsPage() {
  const { savedBoards, renameBoard, deleteBoard, createSession, updateSession } = useApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleOpenBoard = (boardId: string) => {
    const board = savedBoards.find((b) => b.id === boardId);
    if (!board) return;
    if (board.sessionId) {
      navigate(`/workspace/${board.sessionId}`);
      return;
    }
    const sess = createSession(board.name);
    updateSession({ ...sess, elements: board.elements });
    navigate(`/workspace/${sess.id}`);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex flex-col lg:flex-row">
      <AppSidebar />

      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto space-y-6">
        <div>
          <h1 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
            Saved Whiteboards
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Visual snapshots saved from your AI Whiteboard sessions.
          </p>
        </div>

        {savedBoards.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--surface)] p-12 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              No saved whiteboards yet. Save a board from the workspace toolbar.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedBoards.map((board) => (
              <div
                key={board.id}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] overflow-hidden flex flex-col justify-between"
              >
                {/* Thumbnail preview */}
                <div className="h-36 whiteboard-grid border-b border-[var(--border-color)] p-3 flex items-center justify-center">
                  <svg viewBox="0 0 800 360" className="w-full h-full">
                    {board.elements
                      .filter((el) => el.type !== 'connector')
                      .slice(0, 6)
                      .map((el) => (
                        <rect
                          key={el.id}
                          x={el.x}
                          y={el.y}
                          width={el.width || 120}
                          height={el.height || 50}
                          rx="8"
                          fill={el.fill || '#FFFFFF'}
                          stroke={el.stroke || '#526C60'}
                          strokeWidth="2"
                        />
                      ))}
                  </svg>
                </div>

                <div className="p-4 space-y-3">
                  {editingId === board.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && editName.trim()) {
                            renameBoard(board.id, editName.trim());
                            setEditingId(null);
                          }
                        }}
                        className="flex-1 px-2 py-1 rounded border border-[var(--brand-primary)] bg-[var(--bg-primary)] text-sm"
                        autoFocus
                      />
                      <button
                        onClick={() => {
                          if (editName.trim()) renameBoard(board.id, editName.trim());
                          setEditingId(null);
                        }}
                        className="px-2.5 py-1 rounded bg-[var(--brand-primary)] text-white text-xs"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div>
                      <h2 className="font-display font-semibold text-base text-[var(--text-primary)] truncate">
                        {board.name}
                      </h2>
                      <p className="text-xs text-[var(--text-secondary)] truncate">
                        From: {board.sessionTitle} • {new Date(board.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--border-color)]">
                    <button
                      onClick={() => handleOpenBoard(board.id)}
                      className="px-3 py-1.5 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-90"
                    >
                      Open board
                      <ExternalLink className="w-3 h-3" />
                    </button>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setEditingId(board.id);
                          setEditName(board.name);
                        }}
                        className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                        aria-label="Rename board"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeleteId(board.id)}
                        className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--error)] hover:bg-[var(--bg-secondary)]"
                        aria-label="Delete board"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <ConfirmModal
        open={deleteId !== null}
        title="Delete saved board?"
        description="This will remove the saved whiteboard from your collection."
        confirmLabel="Delete"
        danger
        onConfirm={() => {
          if (deleteId) deleteBoard(deleteId);
          setDeleteId(null);
        }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
