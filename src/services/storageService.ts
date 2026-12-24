import { INITIAL_SAVED_BOARDS, INITIAL_SESSIONS } from '../data/demoData';
import type { SavedBoard, UserProfile, UserSettings, WorkspaceSession } from '../types';

const KEYS = {
  AUTH: 'ai_wb_auth_user',
  ONBOARDING: 'ai_wb_onboarding_done',
  SESSIONS: 'ai_wb_sessions',
  BOARDS: 'ai_wb_saved_boards',
  SETTINGS: 'ai_wb_settings',
};

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  voicePlayback: true,
  playbackSpeed: 1.0,
  selectedVoiceURI: '',
  showGrid: true,
  reduceAnimations: false,
  defaultLayout: 'balanced',
};

export const storageService = {
  getAuthUser(): UserProfile | null {
    try {
      const raw = localStorage.getItem(KEYS.AUTH);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  setAuthUser(user: UserProfile | null) {
    if (user) {
      localStorage.setItem(KEYS.AUTH, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.AUTH);
    }
  },

  isOnboardingDone(): boolean {
    return localStorage.getItem(KEYS.ONBOARDING) === 'true';
  },

  setOnboardingDone(done: boolean) {
    localStorage.setItem(KEYS.ONBOARDING, done ? 'true' : 'false');
  },

  getSessions(): WorkspaceSession[] {
    try {
      const raw = localStorage.getItem(KEYS.SESSIONS);
      if (!raw) {
        localStorage.setItem(KEYS.SESSIONS, JSON.stringify(INITIAL_SESSIONS));
        return INITIAL_SESSIONS;
      }
      return JSON.parse(raw);
    } catch {
      return INITIAL_SESSIONS;
    }
  },

  saveSessions(sessions: WorkspaceSession[]) {
    localStorage.setItem(KEYS.SESSIONS, JSON.stringify(sessions));
  },

  getSavedBoards(): SavedBoard[] {
    try {
      const raw = localStorage.getItem(KEYS.BOARDS);
      if (!raw) {
        localStorage.setItem(KEYS.BOARDS, JSON.stringify(INITIAL_SAVED_BOARDS));
        return INITIAL_SAVED_BOARDS;
      }
      return JSON.parse(raw);
    } catch {
      return INITIAL_SAVED_BOARDS;
    }
  },

  saveBoards(boards: SavedBoard[]) {
    localStorage.setItem(KEYS.BOARDS, JSON.stringify(boards));
  },

  getSettings(): UserSettings {
    try {
      const raw = localStorage.getItem(KEYS.SETTINGS);
      return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings(settings: UserSettings) {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  },

  clearAllDemoData() {
    localStorage.removeItem(KEYS.SESSIONS);
    localStorage.removeItem(KEYS.BOARDS);
    localStorage.removeItem(KEYS.SETTINGS);
    localStorage.removeItem(KEYS.ONBOARDING);
  },
};
