import { motion } from 'framer-motion';
import { Mic, MicOff, Square, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { VoiceState } from '../../types';

interface VoiceControlsProps {
  voiceState: VoiceState;
  muted: boolean;
  onToggleMic: () => void;
  onStop: () => void;
  onToggleMute: () => void;
  recognitionSupported: boolean;
}

export function VoiceControls({
  voiceState,
  muted,
  onToggleMic,
  onStop,
  onToggleMute,
  recognitionSupported,
}: VoiceControlsProps) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (voiceState !== 'LISTENING' && voiceState !== 'SPEAKING') {
      return;
    }
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [voiceState]);

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const statusText: Record<VoiceState, string> = {
    IDLE: recognitionSupported ? 'Ready to listen' : 'Text mode (voice unavailable)',
    LISTENING: 'Listening...',
    PROCESSING: 'AI thinking...',
    SPEAKING: 'Speaking...',
    PAUSED: 'Paused',
    ENDED: 'Session ended',
  };

  return (
    <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)]/70 p-3 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onToggleMic}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shrink-0 ${
            voiceState === 'LISTENING'
              ? 'bg-[var(--error)] text-white shadow-sm'
              : 'bg-[var(--brand-primary)] text-white hover:opacity-90'
          }`}
          aria-label={voiceState === 'LISTENING' ? 'Stop listening' : 'Start voice input'}
          title={recognitionSupported ? 'Toggle microphone' : 'Browser speech recognition unavailable'}
        >
          {voiceState === 'LISTENING' ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[var(--text-primary)] truncate">
              {statusText[voiceState]}
            </span>
            {(voiceState === 'LISTENING' || voiceState === 'SPEAKING') && (
              <span className="font-mono-tech text-[10px] text-[var(--text-secondary)]">
                {formatDuration(seconds)}
              </span>
            )}
          </div>

          {/* Animated waveform */}
          <div className="flex items-center gap-1 h-4 mt-1" aria-hidden="true">
            {[0.3, 0.8, 0.5, 1, 0.6, 0.9, 0.4, 0.7].map((h, i) => (
              <motion.span
                key={i}
                className={`w-0.5 rounded-full ${
                  voiceState === 'LISTENING' || voiceState === 'SPEAKING'
                    ? 'bg-[var(--brand-primary)]'
                    : 'bg-[var(--border-color)]'
                }`}
                animate={
                  voiceState === 'LISTENING' || voiceState === 'SPEAKING'
                    ? { height: [`${h * 5}px`, `${h * 14}px`, `${h * 5}px`] }
                    : { height: '4px' }
                }
                transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.07 }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {(voiceState === 'LISTENING' || voiceState === 'SPEAKING') && (
          <button
            onClick={onStop}
            className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--error)] hover:bg-[var(--bg-secondary)]"
            title="Stop"
            aria-label="Stop voice interaction"
          >
            <Square className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          onClick={onToggleMute}
          className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
          title={muted ? 'Unmute AI voice' : 'Mute AI voice'}
          aria-label={muted ? 'Unmute AI voice' : 'Mute AI voice'}
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
