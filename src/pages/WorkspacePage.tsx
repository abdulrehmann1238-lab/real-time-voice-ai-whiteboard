import {
  Bookmark,
  Download,
  History,
  LayoutDashboard,
  Maximize2,
  MessageSquare,
  PanelLeft,
  PanelRight,
  Redo2,
  Settings,
  Trash2,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { BrandLogo } from '../components/common/BrandLogo';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { ConversationPanel } from '../components/conversation/ConversationPanel';
import { WhiteboardCanvas } from '../components/whiteboard/WhiteboardCanvas';
import { useApp } from '../context/AppContext';
import { mockAIEngine } from '../services/mockAIEngine';
import { voiceService } from '../services/voiceService';
import type { ChatMessage, Point, ToolType, VoiceState, WhiteboardElement } from '../types';

export function WorkspacePage() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { sessions, updateSession, saveBoard, settings, addToast } = useApp();

  const session = sessions.find((s) => s.id === sessionId) || sessions[0];

  const [title, setTitle] = useState(session?.title || 'AI Whiteboard Session');
  const [messages, setMessages] = useState<ChatMessage[]>(session?.messages || []);
  const [elements, setElements] = useState<WhiteboardElement[]>(session?.elements || []);
  const [historyStack, setHistoryStack] = useState<WhiteboardElement[][]>([session?.elements || []]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const [activeTool, setActiveTool] = useState<ToolType>('select');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<Point>({ x: 0, y: 0 });
  const [highlightedIds, setHighlightedIds] = useState<string[]>([]);
  const [isThinking, setIsThinking] = useState(false);

  const [voiceState, setVoiceState] = useState<VoiceState>('IDLE');
  const [muted, setMuted] = useState(!settings.voicePlayback);
  const stopRecognitionRef = useRef<(() => void) | null>(null);

  const [showLeftSidebar, setShowLeftSidebar] = useState(true);
  const [showRightPanel, setShowRightPanel] = useState(true);
  const [mobileTab, setMobileTab] = useState<'canvas' | 'chat'>('canvas');
  const [clearModalOpen, setClearModalOpen] = useState(false);

  const initialPromptHandled = useRef(false);

  // Sync session state when switching sessions
  useEffect(() => {
    if (!session) return;
    setTitle(session.title);
    setMessages(session.messages);
    setElements(session.elements);
    setHistoryStack([session.elements]);
    setHistoryIndex(0);
    setHighlightedIds([]);
  }, [session?.id]);

  // Persist changes to session
  useEffect(() => {
    if (!session) return;
    updateSession({
      ...session,
      title,
      messages,
      elements,
      updatedAt: new Date().toISOString(),
    });
  }, [title, messages, elements]);

  const handleElementsChange = useCallback(
    (next: WhiteboardElement[], recordHistory = true) => {
      setElements(next);
      if (recordHistory) {
        setHistoryStack((prev) => [...prev.slice(0, historyIndex + 1), next]);
        setHistoryIndex((idx) => idx + 1);
      }
    },
    [historyIndex]
  );

  const handleUndo = () => {
    if (historyIndex > 0) {
      const nextIdx = historyIndex - 1;
      setHistoryIndex(nextIdx);
      setElements(historyStack[nextIdx]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < historyStack.length - 1) {
      const nextIdx = historyIndex + 1;
      setHistoryIndex(nextIdx);
      setElements(historyStack[nextIdx]);
    }
  };

  const handleSendPrompt = useCallback(
    (promptText: string) => {
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: promptText,
        timestamp: nowTime,
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsThinking(true);
      setVoiceState('PROCESSING');

      setTimeout(() => {
        const result = mockAIEngine.generateResponse(promptText, messages, elements);
        const aiMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: result.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isSimulated: true,
          diagramTopic: result.topic,
        };

        setMessages((prev) => [...prev, aiMsg]);
        setIsThinking(false);

        if (!muted && settings.voicePlayback) {
          setVoiceState('SPEAKING');
          voiceService.speak(result.text, {
            rate: settings.playbackSpeed,
            voiceURI: settings.selectedVoiceURI,
            onEnd: () => setVoiceState('IDLE'),
          });
        } else {
          setVoiceState('IDLE');
        }

        // Progressive synchronized diagram rendering
        if (result.diagram) {
          const steps = result.diagram.steps;
          let accumulated = [...elements];
          steps.forEach((step, idx) => {
            setTimeout(() => {
              accumulated = [...accumulated, ...step.elements];
              handleElementsChange(accumulated, idx === steps.length - 1);
              setHighlightedIds(step.highlightIds);
              if (idx === steps.length - 1) {
                setTimeout(() => setHighlightedIds([]), 1200);
              }
            }, idx * (settings.reduceAnimations ? 50 : 420));
          });
        }
      }, 650);
    },
    [elements, handleElementsChange, messages, muted, settings]
  );

  // Handle initial prompt passed from Dashboard quick-start
  useEffect(() => {
    const state = location.state as { initialPrompt?: string } | null;
    if (state?.initialPrompt && !initialPromptHandled.current) {
      initialPromptHandled.current = true;
      handleSendPrompt(state.initialPrompt);
    }
  }, [location.state, handleSendPrompt]);

  const handleToggleMic = () => {
    if (voiceState === 'LISTENING') {
      stopRecognitionRef.current?.();
      setVoiceState('IDLE');
      return;
    }

    if (!voiceService.isRecognitionSupported()) {
      addToast({
        type: 'warning',
        title: 'Speech recognition unavailable',
        description: 'Your browser does not support Web Speech API. Please type your question below.',
      });
      return;
    }

    setVoiceState('LISTENING');
    let finalTranscript = '';
    stopRecognitionRef.current = voiceService.startRecognition(
      (text, isFinal) => {
        if (isFinal) {
          finalTranscript = text;
        }
      },
      (err) => {
        addToast({ type: 'error', title: 'Microphone error', description: err });
        setVoiceState('IDLE');
      },
      () => {
        if (finalTranscript.trim()) {
          handleSendPrompt(finalTranscript.trim());
        } else {
          setVoiceState('IDLE');
        }
      }
    );
  };

  const handleExportSVG = () => {
    const blob = new Blob(
      [
        `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="500" viewBox="0 0 900 500"><rect width="100%" height="100%" fill="#F6F5F0"/>${elements
          .filter((e) => e.type !== 'connector' && e.type !== 'path')
          .map(
            (e) =>
              `<rect x="${e.x}" y="${e.y}" width="${e.width}" height="${e.height}" rx="10" fill="${
                e.fill || '#FFFFFF'
              }" stroke="${e.stroke || '#526C60'}" stroke-width="1.5"/><text x="${
                e.x + e.width / 2
              }" y="${e.y + e.height / 2 + 4}" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#202C2A">${
                e.text || ''
              }</text>`
          )
          .join('')}</svg>`,
      ],
      { type: 'image/svg+xml' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    addToast({ type: 'success', title: 'Exported SVG', description: 'Whiteboard downloaded.' });
  };

  return (
    <div className="h-screen flex flex-col bg-[var(--bg-primary)] overflow-hidden">
      {/* Top Toolbar */}
      <header className="h-14 shrink-0 border-b border-[var(--border-color)] bg-[var(--surface)] px-3 sm:px-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={() => setShowLeftSidebar((v) => !v)}
            className="hidden lg:inline-flex p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
            title="Toggle sidebar"
            aria-label="Toggle sidebar"
          >
            <PanelLeft className="w-4 h-4" />
          </button>
          <Link to="/dashboard" className="shrink-0">
            <BrandLogo size="sm" showText={false} />
          </Link>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="font-display text-sm font-semibold text-[var(--text-primary)] bg-transparent border border-transparent hover:border-[var(--border-color)] focus:border-[var(--brand-primary)] rounded px-2 py-1 outline-none truncate max-w-[140px] sm:max-w-xs"
            aria-label="Session title"
          />
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[11px] px-2 py-0.5 rounded-full bg-[var(--bg-secondary)] text-[var(--brand-primary)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4A7C59]" />
            Synced
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            onClick={handleUndo}
            disabled={historyIndex <= 0}
            className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] disabled:opacity-35"
            title="Undo"
            aria-label="Undo"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleRedo}
            disabled={historyIndex >= historyStack.length - 1}
            className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] disabled:opacity-35"
            title="Redo"
            aria-label="Redo"
          >
            <Redo2 className="w-4 h-4" />
          </button>

          <div className="hidden sm:block w-px h-4 bg-[var(--border-color)] mx-1" />

          <button
            onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.15).toFixed(2)))}
            className="hidden sm:inline-flex p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
            title="Zoom out"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="hidden md:inline font-mono-tech text-xs text-[var(--text-secondary)] w-11 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
            className="hidden sm:inline-flex p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
            title="Zoom in"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
            className="hidden sm:inline-flex p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
            title="Fit to screen"
            aria-label="Fit to screen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          <div className="w-px h-4 bg-[var(--border-color)] mx-1" />

          <button
            onClick={() => saveBoard(title, elements, session?.id, title)}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-[var(--bg-secondary)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--brand-primary)] hover:text-white transition-colors inline-flex items-center gap-1.5"
            title="Save board"
            aria-label="Save board"
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Save</span>
          </button>
          <button
            onClick={handleExportSVG}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border border-[var(--border-color)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] inline-flex items-center gap-1.5"
            title="Export SVG"
            aria-label="Export SVG"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Export</span>
          </button>
          <button
            onClick={() => setClearModalOpen(true)}
            className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--error)] hover:bg-[var(--bg-secondary)]"
            title="Clear board"
            aria-label="Clear board"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowRightPanel((v) => !v)}
            className="hidden lg:inline-flex p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
            title="Toggle AI panel"
            aria-label="Toggle AI panel"
          >
            <PanelRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main 3-Panel Body */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Compact Sidebar (Desktop) */}
        {showLeftSidebar && (
          <aside className="hidden lg:flex w-52 shrink-0 flex-col justify-between border-r border-[var(--border-color)] bg-[var(--surface)] p-3">
            <nav className="space-y-1" aria-label="Workspace quick links">
              <Link
                to="/dashboard"
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
              <Link
                to="/history"
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
              >
                <History className="w-4 h-4" />
                History
              </Link>
              <Link
                to="/saved-boards"
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
              >
                <Bookmark className="w-4 h-4" />
                Saved Boards
              </Link>
              <Link
                to="/settings"
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
              >
                <Settings className="w-4 h-4" />
                Settings
              </Link>
            </nav>

            <button
              onClick={() => navigate('/dashboard')}
              className="w-full py-2 px-3 rounded-lg border border-[var(--border-color)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
            >
              End session
            </button>
          </aside>
        )}

        {/* Center Whiteboard */}
        <main
          className={`flex-1 relative overflow-hidden ${
            mobileTab === 'chat' ? 'hidden lg:block' : 'block'
          }`}
        >
          <WhiteboardCanvas
            elements={elements}
            onChangeElements={handleElementsChange}
            highlightedIds={highlightedIds}
            zoom={zoom}
            pan={pan}
            onPanChange={setPan}
            showGrid={settings.showGrid}
            activeTool={activeTool}
            onToolChange={setActiveTool}
          />
        </main>

        {/* Right AI Conversation Panel */}
        {showRightPanel && (
          <aside
            className={`w-full lg:w-[360px] shrink-0 overflow-hidden ${
              mobileTab === 'canvas' ? 'hidden lg:block' : 'block'
            }`}
          >
            <ConversationPanel
              messages={messages}
              isThinking={isThinking}
              voiceState={voiceState}
              muted={muted}
              recognitionSupported={voiceService.isRecognitionSupported()}
              onSendPrompt={handleSendPrompt}
              onRegenerate={() => {
                const lastUser = [...messages].reverse().find((m) => m.role === 'user');
                if (lastUser) handleSendPrompt(lastUser.content);
              }}
              onClearConversation={() => {
                setMessages([]);
                addToast({ type: 'info', title: 'Conversation cleared' });
              }}
              onToggleMic={handleToggleMic}
              onStopVoice={() => {
                stopRecognitionRef.current?.();
                voiceService.stopSpeaking();
                setVoiceState('IDLE');
              }}
              onToggleMute={() => {
                if (!muted) voiceService.stopSpeaking();
                setMuted((m) => !m);
              }}
              onSpeakMessage={(text) => {
                if (muted) return;
                setVoiceState('SPEAKING');
                voiceService.speak(text, {
                  rate: settings.playbackSpeed,
                  voiceURI: settings.selectedVoiceURI,
                  onEnd: () => setVoiceState('IDLE'),
                });
              }}
              onDemoAttachment={() =>
                addToast({
                  type: 'info',
                  title: 'Demo Attachment',
                  description: 'File attachments are simulated in this frontend prototype.',
                })
              }
              onCopyText={(text) => {
                navigator.clipboard?.writeText(text);
                addToast({ type: 'success', title: 'Copied to clipboard' });
              }}
            />
          </aside>
        )}
      </div>

      {/* Mobile Bottom Tab Switcher */}
      <div className="lg:hidden h-12 shrink-0 border-t border-[var(--border-color)] bg-[var(--surface)] grid grid-cols-2">
        <button
          onClick={() => setMobileTab('canvas')}
          className={`flex items-center justify-center gap-2 text-xs font-medium ${
            mobileTab === 'canvas' ? 'text-[var(--brand-primary)] bg-[var(--bg-secondary)]/60' : 'text-[var(--text-secondary)]'
          }`}
        >
          <Maximize2 className="w-4 h-4" />
          Whiteboard
        </button>
        <button
          onClick={() => setMobileTab('chat')}
          className={`flex items-center justify-center gap-2 text-xs font-medium ${
            mobileTab === 'chat' ? 'text-[var(--brand-primary)] bg-[var(--bg-secondary)]/60' : 'text-[var(--text-secondary)]'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          AI Assistant ({messages.length})
        </button>
      </div>

      <ConfirmModal
        open={clearModalOpen}
        title="Clear whiteboard?"
        description="This will remove all elements from the current canvas. You can still undo this action."
        confirmLabel="Clear board"
        danger
        onConfirm={() => {
          handleElementsChange([], true);
          setClearModalOpen(false);
          addToast({ type: 'info', title: 'Whiteboard cleared' });
        }}
        onCancel={() => setClearModalOpen(false)}
      />
    </div>
  );
}
