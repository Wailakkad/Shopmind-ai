import axios from 'axios';
import { mockProducts, mockSessions, mockMessages } from './mockData';
import { Product, ChatSession, Message } from '../types';

const API_URL = (import.meta as any).env?.VITE_API_URL || '';

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
});

let isApiUnavailable = false;

export async function checkApiHealth(): Promise<boolean> {
  if (isApiUnavailable) return false;
  try {
    const response = await axios.get(`${API_URL}/api/products`, { timeout: 1200 });
    return response.status === 200;
  } catch (err) {
    isApiUnavailable = true;
    console.warn('ShopMind AI: Backend API is not active. Switching to mock data sandbox engine.');
    return false;
  }
}

export const chatService = {
  async getSessions(): Promise<ChatSession[]> {
    try {
      const response = await api.get('/chat/sessions');
      return response.data;
    } catch (err) {
      isApiUnavailable = true;
      const listStr = localStorage.getItem('shopmind_sessions');
      if (listStr) return JSON.parse(listStr);
      localStorage.setItem('shopmind_sessions', JSON.stringify(mockSessions));
      return mockSessions;
    }
  },

  async getMessages(sessionId: string): Promise<Message[]> {
    try {
      const response = await api.get(`/chat/sessions/${sessionId}`);
      return response.data.messages || response.data;
    } catch (err) {
      isApiUnavailable = true;
      const savedMessagesStr = localStorage.getItem(`shopmind_msg_${sessionId}`);
      if (savedMessagesStr) return JSON.parse(savedMessagesStr);

      const predefined = mockMessages[sessionId] || [];
      localStorage.setItem(`shopmind_msg_${sessionId}`, JSON.stringify(predefined));
      return predefined;
    }
  },

  async sendMessage(sessionId: string | null, content: string): Promise<{ message: Message; reply: Message; sessionId: string }> {
    try {
      const response = await api.post('/chat', { sessionId, message: content });
      return response.data;
    } catch (err) {
      isApiUnavailable = true;
      const sid = sessionId || 'sess_' + Math.random().toString(36).substring(2, 9);

      const userMsg: Message = {
        _id: 'msg_u_' + Date.now(),
        role: 'user',
        content,
        createdAt: new Date().toISOString(),
      };

      const lowerQuery = content.toLowerCase();
      let matchedProducts: Product[] = [];

      if (lowerQuery.includes('jacket') || lowerQuery.includes('coat') || lowerQuery.includes('mom') || lowerQuery.includes('earth')) {
        matchedProducts = mockProducts.slice(0, 3);
      } else if (lowerQuery.includes('headphone') || lowerQuery.includes('sound') || lowerQuery.includes('audio') || lowerQuery.includes('earbud')) {
        matchedProducts = mockProducts.slice(5, 8);
      } else if (lowerQuery.includes('blanket') || lowerQuery.includes('pillow') || lowerQuery.includes('bed') || lowerQuery.includes('candle')) {
        matchedProducts = mockProducts.slice(10, 13);
      } else if (lowerQuery.includes('boot') || lowerQuery.includes('shoe') || lowerQuery.includes('hiking') || lowerQuery.includes('scarf') || lowerQuery.includes('bag')) {
        matchedProducts = mockProducts.slice(15, 18);
      } else {
        matchedProducts = [mockProducts[0], mockProducts[6], mockProducts[12]];
      }

      let replyText = `I analyzed our product catalog to help you. Here are the top matched recommendations based on your description:\n\n`;
      matchedProducts.forEach(p => {
        replyText += `- [**${p.name}**](${p.pageUrl}) — **$${p.price}** | Rated ${p.rating}/5. ${p.description.substring(0, 80)}...\n`;
      });
      replyText += `\nWould you like to ask specific questions about their sizing or active stock? Let me know how I can help!`;

      const assistantMsg: Message = {
        _id: 'msg_a_' + Date.now(),
        role: 'assistant',
        content: replyText,
        products: matchedProducts,
        createdAt: new Date().toISOString(),
      };

      const savedMessagesStr = localStorage.getItem(`shopmind_msg_${sid}`) || '[]';
      const existing: Message[] = JSON.parse(savedMessagesStr);
      const updated = [...existing, userMsg, assistantMsg];
      localStorage.setItem(`shopmind_msg_${sid}`, JSON.stringify(updated));

      const sessionsListStr = localStorage.getItem('shopmind_sessions') || '[]';
      const sessionsList: ChatSession[] = JSON.parse(sessionsListStr).length > 0 ? JSON.parse(sessionsListStr) : [...mockSessions];
      const matchIndex = sessionsList.findIndex(s => s._id === sid);
      if (matchIndex === -1) {
        const title = content.length > 25 ? content.substring(0, 25).trim() + '...' : content;
        const newSession: ChatSession = {
          _id: sid,
          title,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          messageCount: updated.length,
        };
        sessionsList.unshift(newSession);
        localStorage.setItem('shopmind_sessions', JSON.stringify(sessionsList));
      } else {
        sessionsList[matchIndex].updatedAt = new Date().toISOString();
        sessionsList[matchIndex].messageCount = updated.length;
        localStorage.setItem('shopmind_sessions', JSON.stringify(sessionsList));
      }

      return {
        message: userMsg,
        reply: assistantMsg,
        sessionId: sid
      };
    }
  },

  async deleteSession(sessionId: string): Promise<boolean> {
    try {
      await api.delete(`/chat/sessions/${sessionId}`);
      return true;
    } catch (err) {
      isApiUnavailable = true;
      const sessionsListStr = localStorage.getItem('shopmind_sessions') || '[]';
      let list: ChatSession[] = JSON.parse(sessionsListStr);
      list = list.filter(s => s._id !== sessionId);
      localStorage.setItem('shopmind_sessions', JSON.stringify(list));
      localStorage.removeItem(`shopmind_msg_${sessionId}`);
      return true;
    }
  }
};

export const productService = {
  async getProducts(): Promise<Product[]> {
    try {
      const response = await api.get('/products');
      return response.data;
    } catch (err) {
      return mockProducts;
    }
  },

  async getProductById(id: string): Promise<Product> {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (err) {
      const match = mockProducts.find(p => p._id === id);
      if (!match) throw new Error('Product not found in mock index');
      return match;
    }
  }
};
