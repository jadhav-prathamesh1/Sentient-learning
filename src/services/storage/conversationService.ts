import { ChatMessage } from '../../types';

export interface Conversation {
  id: string;
  userId: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
  aiType: 'gemini' | 'groq';
  settings: {
    enableRAG: boolean;
    enableCrossVerification: boolean;
  };
}

export interface ConversationSummary {
  id: string;
  title: string;
  messageCount: number;
  createdAt: Date;
  updatedAt: Date;
  aiType: 'gemini' | 'groq';
}

export class ConversationService {
  private storageKey = 'ai_chat_conversations';
  private currentConversationKey = 'ai_chat_current_conversation';

  // Get all conversations for a user
  getConversations(userId: string): ConversationSummary[] {
    try {
      const conversations = this.getAllConversations();
      return conversations
        .filter(conv => conv.userId === userId)
        .map(conv => ({
          id: conv.id,
          title: conv.title,
          messageCount: conv.messages.length,
          createdAt: conv.createdAt,
          updatedAt: conv.updatedAt,
          aiType: conv.aiType,
        }))
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    } catch (error) {
      console.error('Failed to get conversations:', error);
      return [];
    }
  }

  // Get a specific conversation
  getConversation(conversationId: string): Conversation | null {
    try {
      const conversations = this.getAllConversations();
      return conversations.find(conv => conv.id === conversationId) || null;
    } catch (error) {
      console.error('Failed to get conversation:', error);
      return null;
    }
  }

  // Create a new conversation
  createConversation(
    userId: string, 
    aiType: 'gemini' | 'groq',
    settings: { enableRAG: boolean; enableCrossVerification: boolean }
  ): Conversation {
    const conversation: Conversation = {
      id: `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      title: 'New Conversation',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      aiType,
      settings,
    };

    this.saveConversation(conversation);
    return conversation;
  }

  // Add a message to a conversation
  addMessage(conversationId: string, message: ChatMessage): boolean {
    try {
      const conversation = this.getConversation(conversationId);
      if (!conversation) return false;

      conversation.messages.push(message);
      conversation.updatedAt = new Date();
      
      // Update title if it's the first user message
      if (conversation.title === 'New Conversation' && message.sender === 'user') {
        conversation.title = message.content.substring(0, 50) + (message.content.length > 50 ? '...' : '');
      }

      this.saveConversation(conversation);
      return true;
    } catch (error) {
      console.error('Failed to add message:', error);
      return false;
    }
  }

  // Update conversation settings
  updateConversationSettings(
    conversationId: string, 
    settings: { enableRAG: boolean; enableCrossVerification: boolean }
  ): boolean {
    try {
      const conversation = this.getConversation(conversationId);
      if (!conversation) return false;

      conversation.settings = settings;
      conversation.updatedAt = new Date();
      this.saveConversation(conversation);
      return true;
    } catch (error) {
      console.error('Failed to update conversation settings:', error);
      return false;
    }
  }

  // Delete a conversation
  deleteConversation(conversationId: string): boolean {
    try {
      const conversations = this.getAllConversations();
      const filtered = conversations.filter(conv => conv.id !== conversationId);
      localStorage.setItem(this.storageKey, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Failed to delete conversation:', error);
      return false;
    }
  }

  // Clear all conversations for a user
  clearUserConversations(userId: string): boolean {
    try {
      const conversations = this.getAllConversations();
      const filtered = conversations.filter(conv => conv.userId !== userId);
      localStorage.setItem(this.storageKey, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Failed to clear user conversations:', error);
      return false;
    }
  }

  // Set current conversation
  setCurrentConversation(conversationId: string | null): void {
    if (conversationId) {
      localStorage.setItem(this.currentConversationKey, conversationId);
    } else {
      localStorage.removeItem(this.currentConversationKey);
    }
  }

  // Get current conversation
  getCurrentConversation(): Conversation | null {
    try {
      const conversationId = localStorage.getItem(this.currentConversationKey);
      if (!conversationId) return null;
      return this.getConversation(conversationId);
    } catch (error) {
      console.error('Failed to get current conversation:', error);
      return null;
    }
  }

  // Export conversation data
  exportConversation(conversationId: string): string | null {
    try {
      const conversation = this.getConversation(conversationId);
      if (!conversation) return null;
      return JSON.stringify(conversation, null, 2);
    } catch (error) {
      console.error('Failed to export conversation:', error);
      return null;
    }
  }

  // Import conversation data
  importConversation(data: string): boolean {
    try {
      const conversation: Conversation = JSON.parse(data);
      conversation.id = `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      conversation.createdAt = new Date(conversation.createdAt);
      conversation.updatedAt = new Date(conversation.updatedAt);
      
      this.saveConversation(conversation);
      return true;
    } catch (error) {
      console.error('Failed to import conversation:', error);
      return false;
    }
  }

  // Get storage statistics
  getStorageStats(): { totalConversations: number; totalMessages: number; storageSize: number } {
    try {
      const conversations = this.getAllConversations();
      const totalMessages = conversations.reduce((sum, conv) => sum + conv.messages.length, 0);
      const storageSize = new Blob([JSON.stringify(conversations)]).size;
      
      return {
        totalConversations: conversations.length,
        totalMessages,
        storageSize,
      };
    } catch (error) {
      console.error('Failed to get storage stats:', error);
      return { totalConversations: 0, totalMessages: 0, storageSize: 0 };
    }
  }

  // Private methods
  private getAllConversations(): Conversation[] {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (!data) return [];
      
      const conversations = JSON.parse(data);
      return conversations.map((conv: any) => ({
        ...conv,
        createdAt: new Date(conv.createdAt),
        updatedAt: new Date(conv.updatedAt),
      }));
    } catch (error) {
      console.error('Failed to parse conversations from storage:', error);
      return [];
    }
  }

  private saveConversation(conversation: Conversation): void {
    try {
      const conversations = this.getAllConversations();
      const existingIndex = conversations.findIndex(conv => conv.id === conversation.id);
      
      if (existingIndex >= 0) {
        conversations[existingIndex] = conversation;
      } else {
        conversations.push(conversation);
      }
      
      localStorage.setItem(this.storageKey, JSON.stringify(conversations));
    } catch (error) {
      console.error('Failed to save conversation:', error);
    }
  }
}

// Singleton instance
let conversationService: ConversationService | null = null;

export const getConversationService = (): ConversationService => {
  if (!conversationService) {
    conversationService = new ConversationService();
  }
  return conversationService;
};
