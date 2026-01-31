
export enum View {
  CHAT = 'CHAT',
  SCREENSHOT = 'SCREENSHOT',
  RIZZ = 'RIZZ',
  COMMUNITY = 'COMMUNITY',
  PROFILE = 'PROFILE'
}

export interface Message {
  id: string;
  role: 'user' | 'frae';
  content: string;
  timestamp: number;
}

export interface RizzPost {
  id: string;
  author: string;
  content: string;
  likes: number;
  timestamp: number;
}

export interface ScreenshotReply {
  strategy: string;
  reply: string;
  context: string;
}
