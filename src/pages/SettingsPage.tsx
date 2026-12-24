import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { AppSidebar } from '../components/navigation/AppSidebar';
import { useApp } from '../context/AppContext';
import { voiceService } from '../services/voiceService';

export function SettingsPage() {
  const { user, settings, updateSettings, signOut, clearDemoData, addToast } = useApp();
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [confirmReset, setConfirmReset] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setVoices(voiceService.getVoices());
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex flex-col lg:flex-row">
      <AppSidebar />

      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-3xl w-full mx-auto space-y-8">
        <div>
          <h1 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
            Settings
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Customize your workspace appearance, voice preferences, and demo data.
          </p>
        </div>

        {/* Profile */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 space-y-4">
          <h2 className="font-display font-semibold text-base text-[var(--text-primary)]">Profile</h2>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[var(--brand-primary)] text-white font-semibold flex items-center justify-center">
              {user?.avatarInitials || 'AW'}
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">{user?.name || 'Demo User'}</p>
              <p className="text-xs text-[var(--text-secondary)]">{user?.email || 'demo@aiwhiteboard.app'}</p>
            </div>
          </div>
        </section>

        {/* Appearance */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 space-y-4">
          <h2 className="font-display font-semibold text-base text-[var(--text-primary)]">Appearance</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">Theme</p>
              <p className="text-xs text-[var(--text-secondary)]">Switch between warm ivory light and deep forest dark.</p>
            </div>
            <div className="flex items-center gap-2">
              {(['light', 'dark'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    updateSettings({ theme: t });
                    addToast({ type: 'success', title: `Switched to ${t} theme` });
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium capitalize border transition-colors ${
                    settings.theme === t
                      ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                      : 'border-[var(--border-color)] text-[var(--text-primary)]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Voice Preferences */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 space-y-5">
          <h2 className="font-display font-semibold text-base text-[var(--text-primary)]">
            Voice Preferences
          </h2>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">AI Voice Playback</p>
              <p className="text-xs text-[var(--text-secondary)]">Read AI responses aloud using browser SpeechSynthesis.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.voicePlayback}
              onChange={(e) => updateSettings({ voicePlayback: e.target.checked })}
              className="w-4 h-4 accent-[var(--brand-primary)]"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <label htmlFor="speed-range" className="text-sm font-medium text-[var(--text-primary)]">
              Playback Speed ({settings.playbackSpeed}x)
            </label>
            <input
              id="speed-range"
              type="range"
              min="0.75"
              max="1.5"
              step="0.25"
              value={settings.playbackSpeed}
              onChange={(e) => updateSettings({ playbackSpeed: parseFloat(e.target.value) })}
              className="w-40 accent-[var(--brand-primary)]"
            />
          </div>

          {voices.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label htmlFor="voice-select" className="text-sm font-medium text-[var(--text-primary)]">
                Browser Voice
              </label>
              <select
                id="voice-select"
                value={settings.selectedVoiceURI}
                onChange={(e) => updateSettings({ selectedVoiceURI: e.target.value })}
                className="px-3 py-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-xs text-[var(--text-primary)] max-w-xs"
              >
                <option value="">System Default</option>
                {voices.slice(0, 12).map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>
          )}
        </section>

        {/* Workspace */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 space-y-4">
          <h2 className="font-display font-semibold text-base text-[var(--text-primary)]">Workspace</h2>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">Whiteboard Dotted Grid</p>
              <p className="text-xs text-[var(--text-secondary)]">Show alignment dots on the canvas.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.showGrid}
              onChange={(e) => updateSettings({ showGrid: e.target.checked })}
              className="w-4 h-4 accent-[var(--brand-primary)]"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">Reduce Animations</p>
              <p className="text-xs text-[var(--text-secondary)]">Minimize motion in diagrams and transitions.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.reduceAnimations}
              onChange={(e) => updateSettings({ reduceAnimations: e.target.checked })}
              className="w-4 h-4 accent-[var(--brand-primary)]"
            />
          </div>
        </section>

        {/* Account */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 space-y-4">
          <h2 className="font-display font-semibold text-base text-[var(--text-primary)]">Account</h2>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                signOut();
                navigate('/');
              }}
              className="px-4 py-2 rounded-lg border border-[var(--border-color)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
            >
              Sign out
            </button>
            <button
              onClick={() => setConfirmReset(true)}
              className="px-4 py-2 rounded-lg border border-[var(--error)]/40 text-sm font-medium text-[var(--error)] hover:bg-[var(--error)]/10"
            >
              Clear demo data
            </button>
          </div>
        </section>
      </main>

      <ConfirmModal
        open={confirmReset}
        title="Reset all demo data?"
        description="This will restore the default sample sessions, saved boards, and settings."
        confirmLabel="Reset data"
        danger
        onConfirm={() => {
          clearDemoData();
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
}
