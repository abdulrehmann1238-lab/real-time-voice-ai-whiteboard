import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  SavedBoard,
  ToastItem,
  UserProfile,
  UserSettings,
  WhiteboardElement,
  WorkspaceSession,
} from '../types';
import { DEFAULT_SETTINGS, storageService } from '../services/storageService';

interface AppContextValue {
  user: UserProfile | null;
  onboardingDone: boolean;
  sessions: WorkspaceSession[];
  savedBoards: SavedBoard[];
  settings: UserSettings;
  toasts: ToastItem[];
  signIn: (email: string, name?: string) => void;
  signUp: (name: string, email: string) => void;
  signOut: () => void;
  completeOnboarding: () => void;
  createSession: (title?: string, initialPrompt?: string) => WorkspaceSession;
  updateSession: (session: WorkspaceSession) => void;
  deleteSession: (id: string) => void;
  saveBoard: (name: string, elements: WhiteboardElement[], sessionId?: string, sessionTitle?: string) => void;
  renameBoard: (id: string, name: string) => void;
  deleteBoard: (id: string) => void;
  updateSettings: (partial: Partial<UserSettings>) => void;
  clearDemoData: () => void;
  addToast: (toast: Omit<ToastItem, 'id'>) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => storageService.getAuthUser());
  const [onboardingDone, setOnboardingDone] = useState<boolean>(() => storageService.isOnboardingDone());
  const [sessions, setSessions] = useState<WorkspaceSession[]>(() => storageService.getSessions());
  const [savedBoards, setSavedBoards] = useState<SavedBoard[]>(() => storageService.getSavedBoards());
  const [settings, setSettings] = useState<UserSettings>(() => storageService.getSettings());
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const addToast = (toast: Omit<ToastItem, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const signIn = (email: string, name?: string) => {
    const displayName = name || email.split('@')[0].replace(/[._-]/g, ' ');
    const initials = displayName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0].toUpperCase())
      .join('');
    const profile: UserProfile = {
      name: displayName.replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      avatarInitials: initials || 'AW',
    };
    setUser(profile);
    storageService.setAuthUser(profile);
  };

  const signUp = (name: string, email: string) => {
    signIn(email, name);
  };

  const signOut = () => {
    setUser(null);
    storageService.setAuthUser(null);
    addToast({ type: 'info', title: 'Signed out', description: 'Your demo session has ended.' });
  };

  const completeOnboarding = () => {
    setOnboardingDone(true);
    storageService.setOnboardingDone(true);
  };

  const createSession = (title = 'Untitled Exploration', initialPrompt?: string): WorkspaceSession => {
    const now = new Date().toISOString();
    const newSession: WorkspaceSession = {
      id: `sess-${Date.now().toString(36)}`,
      title,
      createdAt: now,
      updatedAt: now,
      durationMinutes: 1,
      messages: initialPrompt
        ? []
        : [
            {
              id: `msg-${Date.now()}`,
              role: 'assistant',
              content:
                'Welcome to your AI Whiteboard. Speak or type a question below—I will explain the concept and render a synchronized diagram on the canvas.',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              isSimulated: true,
            },
          ],
      elements: [],
      summary: 'New interactive visual session.',
    };
    const next = [newSession, ...sessions];
    setSessions(next);
    storageService.saveSessions(next);
    return newSession;
  };

  const updateSession = (updated: WorkspaceSession) => {
    setSessions((prev) => {
      const next = prev.map((s) => (s.id === updated.id ? updated : s));
      storageService.saveSessions(next);
      return next;
    });
  };

  const deleteSession = (id: string) => {
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== id);
      storageService.saveSessions(next);
      return next;
    });
    addToast({ type: 'success', title: 'Session deleted' });
  };

  const saveBoard = (
    name: string,
    elements: WhiteboardElement[],
    sessionId?: string,
    sessionTitle = 'Workspace Session'
  ) => {
    const newBoard: SavedBoard = {
      id: `board-${Date.now().toString(36)}`,
      name,
      sessionId,
      sessionTitle,
      updatedAt: new Date().toISOString(),
      elements,
    };
    const next = [newBoard, ...savedBoards];
    setSavedBoards(next);
    storageService.saveBoards(next);
    addToast({ type: 'success', title: 'Whiteboard saved', description: `"${name}" added to Saved Boards.` });
  };

  const renameBoard = (id: string, name: string) => {
    const next = savedBoards.map((b) =>
      b.id === id ? { ...b, name, updatedAt: new Date().toISOString() } : b
    );
    setSavedBoards(next);
    storageService.saveBoards(next);
    addToast({ type: 'success', title: 'Board renamed' });
  };

  const deleteBoard = (id: string) => {
    const next = savedBoards.filter((b) => b.id !== id);
    setSavedBoards(next);
    storageService.saveBoards(next);
    addToast({ type: 'success', title: 'Board deleted' });
  };

  const updateSettings = (partial: Partial<UserSettings>) => {
    const next = { ...settings, ...partial };
    setSettings(next);
    storageService.saveSettings(next);
  };

  const clearDemoData = () => {
    storageService.clearAllDemoData();
    setSessions(storageService.getSessions());
    setSavedBoards(storageService.getSavedBoards());
    setSettings(DEFAULT_SETTINGS);
    setOnboardingDone(false);
    addToast({ type: 'info', title: 'Demo data reset', description: 'Default sample sessions restored.' });
  };

  return (
    <AppContext.Provider
      value={{
        user,
        onboardingDone,
        sessions,
        savedBoards,
        settings,
        toasts,
        signIn,
        signUp,
        signOut,
        completeOnboarding,
        createSession,
        updateSession,
        deleteSession,
        saveBoard,
        renameBoard,
        deleteBoard,
        updateSettings,
        clearDemoData,
        addToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
