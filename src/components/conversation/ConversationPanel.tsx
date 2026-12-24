import { Copy, Loader2, Paperclip, RefreshCw, Send, Sparkles, Trash2, Volume2 } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import type { ChatMessage, VoiceState } from '../../types';
import { VoiceControls } from '../voice/VoiceControls';

interface ConversationPanelProps {
  messages: ChatMessage[];
  isThinking: boolean;
  voiceState: VoiceState;
  muted: boolean;
  recognitionSupported: boolean;
  onSendPrompt: (text: string) => void;
  onRegenerate: () => void;
  onClearConversation: () => void;
  onToggleMic: () => void;
  onStopVoice: () => void;
  onToggleMute: () => void;
  onSpeakMessage: (text: string) => void;
  onDemoAttachment: () => void;
  onCopyText: (text: string) => void;
}

const SUGGESTED_PROMPTS = [
  'Explain how a neural network works',
  'Create a diagram for blockchain',
  'Explain photosynthesis',
  'Break this into steps',
  'Summarize the whiteboard',
];

export function ConversationPanel({
  messages,
  isThinking,
  voiceState,
  muted,
  recognitionSupported,
  onSendPrompt,
  onRegenerate,
  onClearConversation,
  onToggleMic,
  onStopVoice,
  onToggleMute,
  onSpeakMessage,
  onDemoAttachment,
  onCopyText,
}: ConversationPanelProps) {
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleSend = () => {
    if (!input.trim() || isThinking) return;
    onSendPrompt(input.trim());
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-[var(--surface)] border-l border-[var(--border-color)]">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[var(--border-color)] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[var(--brand-primary)] text-white flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <h2 className="font-display text-sm font-semibold text-[var(--text-primary)]">
              AI Assistant
            </h2>
            <p className="font-mono-tech text-[10px] text-[var(--text-secondary)]">
              Simulated Multimodal Engine
            </p>
          </div>
        </div>
        <button
          onClick={onClearConversation}
          className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--error)] hover:bg-[var(--bg-secondary)]"
          title="Clear conversation"
          aria-label="Clear conversation"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-[var(--brand-primary)] text-white rounded-br-sm'
                  : 'bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-primary)] rounded-bl-sm'
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>

            <div className="mt-1 flex items-center gap-2 px-1">
              <span className="font-mono-tech text-[10px] text-[var(--text-secondary)]">
                {msg.timestamp}
              </span>
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onSpeakMessage(msg.content)}
                    className="p-1 text-[var(--text-secondary)] hover:text-[var(--brand-primary)]"
                    title="Read aloud"
                    aria-label="Read response aloud"
                  >
                    <Volume2 className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => onCopyText(msg.content)}
                    className="p-1 text-[var(--text-secondary)] hover:text-[var(--brand-primary)]"
                    title="Copy response"
                    aria-label="Copy response"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  <button
                    onClick={onRegenerate}
                    className="p-1 text-[var(--text-secondary)] hover:text-[var(--brand-primary)]"
                    title="Regenerate"
                    aria-label="Regenerate response"
                  >
                    <RefreshCw className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex items-center gap-2 text-xs text-[var(--brand-primary)] bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl px-3.5 py-2.5 w-fit">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Thinking & rendering on whiteboard...</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested Prompts */}
      <div className="px-4 py-2 border-t border-[var(--border-color)] flex items-center gap-1.5 overflow-x-auto">
        {SUGGESTED_PROMPTS.map((p) => (
          <button
            key={p}
            onClick={() => onSendPrompt(p)}
            disabled={isThinking}
            className="shrink-0 px-2.5 py-1 rounded-full bg-[var(--bg-secondary)] hover:bg-[var(--brand-primary)] hover:text-white text-[11px] font-medium text-[var(--text-primary)] transition-colors disabled:opacity-50"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Voice Controls + Composer */}
      <div className="p-3 border-t border-[var(--border-color)] space-y-2.5">
        <VoiceControls
          voiceState={voiceState}
          muted={muted}
          onToggleMic={onToggleMic}
          onStop={onStopVoice}
          onToggleMute={onToggleMute}
          recognitionSupported={recognitionSupported}
        />

        <div className="flex items-end gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-2 focus-within:ring-2 focus-within:ring-[var(--brand-primary)]">
          <button
            type="button"
            onClick={onDemoAttachment}
            className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            title="Attach file (Demo)"
            aria-label="Attach file (Demo)"
          >
            <Paperclip className="w-4 h-4" />
          </button>
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything or describe a diagram..."
            className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] resize-none outline-none py-1 max-h-24"
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim() || isThinking}
            className="p-2 rounded-lg bg-[var(--brand-primary)] text-white disabled:opacity-40 hover:opacity-95 transition-opacity"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
