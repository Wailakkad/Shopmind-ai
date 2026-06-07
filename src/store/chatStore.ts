import { create } from 'zustand';
import { ChatSession, Message } from '../types';
import { chatService } from '../lib/api';

interface ChatState {
  sessions: ChatSession[];
  activeSessionId: string | null;
  messages: Message[];
  isLoading: boolean;
  isTyping: boolean;
  error: string | null;
  
  loadSessions: () => Promise<void>;
  loadMessages: (sessionId: string) => Promise<void>;
  sendMessage: (content: string) => Promise<void>;
  createSession: (title: string) => Promise<string>;
  deleteSession: (sessionId: string) => Promise<void>;
  setActiveSession: (sessionId: string | null) => void;
  clearChat: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  sessions: [],
  activeSessionId: null,
  messages: [],
  isLoading: false,
  isTyping: false,
  error: null,

  loadSessions: async () => {
    set({ isLoading: true, error: null });
    try {
      const sessions = await chatService.getSessions();
      set({ sessions, isLoading: false });
    } catch (err: any) {
      set({ isLoading: false, error: 'Failed to carry chat records.' });
    }
  },

  loadMessages: async (sessionId: string) => {
    set({ isLoading: true, error: null });
    try {
      const messages = await chatService.getMessages(sessionId);
      set({ messages, activeSessionId: sessionId, isLoading: false });
    } catch (err: any) {
      set({ isLoading: false, error: 'Failed to load thread details.' });
    }
  },

  sendMessage: async (content: string) => {
    if (!content.trim()) return;
    const { activeSessionId } = get();
    
    // Optimistic user message append
    const tempUserMsg: Message = {
      _id: 'temp_u_' + Date.now(),
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      messages: [...state.messages, tempUserMsg],
      isTyping: true,
    }));

    try {
      const result = await chatService.sendMessage(activeSessionId, content);
      
      // Update thread and match real generated message IDs
      set((state) => {
        // Remove temp message and append actual messages returned from endpoint/mock
        const base = state.messages.filter((m) => m._id !== tempUserMsg._id);
        return {
          messages: [...base, result.message, result.reply],
          activeSessionId: result.sessionId,
          isTyping: false,
        };
      });

      // Reload list of sessions to reflect latest Title/dates
      await get().loadSessions();
    } catch (err: any) {
      set({ isTyping: false, error: 'Unable to deliver message.' });
    }
  },

  createSession: async (title: string) => {
    const tempId = 'sess_' + Math.random().toString(36).substring(2, 9);
    const newSess: ChatSession = {
      _id: tempId,
      title,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messageCount: 0,
    };

    set((state) => ({
      sessions: [newSess, ...state.sessions],
      activeSessionId: tempId,
      messages: [],
    }));
    return tempId;
  },

  deleteSession: async (sessionId: string) => {
    try {
      await chatService.deleteSession(sessionId);
      
      set((state) => {
        const nextSessions = state.sessions.filter((s) => s._id !== sessionId);
        const nextActive = state.activeSessionId === sessionId 
          ? (nextSessions[0]?._id || null)
          : state.activeSessionId;
          
        return {
          sessions: nextSessions,
          activeSessionId: nextActive,
        };
      });

      const { activeSessionId } = get();
      if (activeSessionId) {
        await get().loadMessages(activeSessionId);
      } else {
        set({ messages: [] });
      }
    } catch (err: any) {
      set({ error: 'Failed to erase chat.' });
    }
  },

  setActiveSession: (sessionId: string | null) => {
    set({ activeSessionId: sessionId });
    if (sessionId) {
      get().loadMessages(sessionId);
    } else {
      set({ messages: [] });
    }
  },

  clearChat: () => {
    set({
      activeSessionId: null,
      messages: [],
    });
  }
}));
