export type VoiceState = 'IDLE' | 'LISTENING' | 'PROCESSING' | 'SPEAKING' | 'PAUSED' | 'ENDED';

export type ToolType =
  | 'select'
  | 'pan'
  | 'text'
  | 'rect'
  | 'circle'
  | 'connector'
  | 'pen'
  | 'eraser';

export type ElementType = 'rect' | 'circle' | 'text' | 'connector' | 'path' | 'equation' | 'node';

export interface Point {
  x: number;
  y: number;
}

export interface WhiteboardElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  text?: string;
  sublabel?: string;
  fill?: string;
  stroke?: string;
  textColor?: string;
  fontSize?: number;
  fromId?: string;
  toId?: string;
  fromPoint?: Point;
  toPoint?: Point;
  points?: Point[];
  groupTag?: string;
  highlighted?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isSimulated?: boolean;
  diagramTopic?: string;
}

export interface WorkspaceSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  durationMinutes: number;
  messages: ChatMessage[];
  elements: WhiteboardElement[];
  summary?: string;
}

export interface SavedBoard {
  id: string;
  name: string;
  sessionId?: string;
  sessionTitle: string;
  updatedAt: string;
  elements: WhiteboardElement[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatarInitials: string;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  voicePlayback: boolean;
  playbackSpeed: number;
  selectedVoiceURI: string;
  showGrid: boolean;
  reduceAnimations: boolean;
  defaultLayout: 'balanced' | 'canvas-focus';
}

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  description?: string;
}
