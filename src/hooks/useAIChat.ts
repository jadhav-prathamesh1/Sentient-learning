import { useState, useCallback, useEffect } from 'react';
import { getAIService, AIResponse } from '../services/ai/aiService';
import { getConversationService, Conversation } from '../services/storage/conversationService';
import { ChatMessage, AIChatConfig, RAGStats, FileUploadResult } from '../types/chat';

export const useAIChat = (config: AIChatConfig, userId?: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeAI, setActiveAI] = useState<'gemini' | 'groq'>('gemini');
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null);
  const [ragStats, setRagStats] = useState<RAGStats>({ documentCount: 0, chunkCount: 0, totalContentLength: 0 });

  const aiService = getAIService();
  const conversationService = getConversationService();

  // Load conversation on mount
  useEffect(() => {
    if (userId) {
      loadCurrentConversation();
    }
  }, [userId]);

  // Update RAG stats when they change
  useEffect(() => {
    updateRAGStats();
  }, [config.enableRAG]);

  const loadCurrentConversation = useCallback(() => {
    if (!userId) return;

    const conversation = conversationService.getCurrentConversation();
    if (conversation && conversation.userId === userId) {
      setCurrentConversation(conversation);
      setMessages(conversation.messages);
      setActiveAI(conversation.aiType);
    } else {
      // Create new conversation
      createNewConversation();
    }
  }, [userId, conversationService]);

  const createNewConversation = useCallback(() => {
    if (!userId) return;

    const conversation = conversationService.createConversation(
      userId,
      activeAI,
      {
        enableRAG: config.enableRAG,
        enableCrossVerification: config.enableCrossVerification,
      }
    );

    setCurrentConversation(conversation);
    setMessages([]);
    conversationService.setCurrentConversation(conversation.id);
  }, [userId, activeAI, config.enableRAG, config.enableCrossVerification, conversationService]);

  const updateRAGStats = useCallback(() => {
    if (config.enableRAG) {
      const stats = aiService.getRAGStats();
      setRagStats(stats);
    } else {
      setRagStats({ documentCount: 0, chunkCount: 0, totalContentLength: 0 });
    }
  }, [config.enableRAG, aiService]);

  const sendMessage = useCallback(async (message: string) => {
    if (!message.trim() || isLoading || !currentConversation) return;

    setError(null);
    setIsLoading(true);

    try {
      // Add user message
      const userMessage: ChatMessage = {
        id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        content: message.trim(),
        sender: 'user',
        timestamp: new Date(),
      };

      // Add user message to conversation
      conversationService.addMessage(currentConversation.id, userMessage);
      setMessages(prev => [...prev, userMessage]);

      // Generate AI response
      let aiResponse: AIResponse;
      
      if (config.enableCrossVerification) {
        aiResponse = await aiService.generateVerifiedResponse(message, config.enableRAG);
      } else if (activeAI === 'gemini') {
        aiResponse = await aiService.generateGeminiResponse(message, config.enableRAG);
      } else {
        aiResponse = await aiService.generateGroqResponse(message, config.enableRAG);
      }

      // Create AI message
      const aiMessage: ChatMessage = {
        id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        content: aiResponse.content,
        sender: 'ai',
        aiType: aiResponse.aiType,
        timestamp: new Date(),
        crossVerified: !!aiResponse.crossVerification?.verified,
        relevantDocuments: aiResponse.relevantDocuments,
      };

      // Add AI message to conversation
      conversationService.addMessage(currentConversation.id, aiMessage);
      setMessages(prev => [...prev, aiMessage]);

      // Update RAG stats
      updateRAGStats();

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
      setError(errorMessage);
      console.error('Error sending message:', err);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, currentConversation, config, activeAI, aiService, conversationService, updateRAGStats]);

  const uploadFile = useCallback(async (file: File): Promise<FileUploadResult> => {
    if (!config.enableRAG) {
      return { success: false, error: 'RAG is disabled' };
    }

    try {
      setIsLoading(true);
      setError(null);

      // Process file upload
      const document = await aiService.processFileUpload(file);
      
      // Update RAG stats
      updateRAGStats();

      return { success: true, documentId: document.id };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to upload file';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, [config.enableRAG, aiService, updateRAGStats]);

  const clearMessages = useCallback(() => {
    setMessages([]);
    if (currentConversation) {
      // Clear messages in conversation
      const updatedConversation = { ...currentConversation, messages: [] };
      conversationService.updateConversationSettings(currentConversation.id, {
        enableRAG: config.enableRAG,
        enableCrossVerification: config.enableCrossVerification,
      });
    }
  }, [currentConversation, conversationService, config.enableRAG, config.enableCrossVerification]);

  const clearKnowledgeBase = useCallback(() => {
    if (config.enableRAG) {
      aiService.clearKnowledgeBase();
      updateRAGStats();
    }
  }, [config.enableRAG, aiService, updateRAGStats]);

  const switchAI = useCallback((aiType: 'gemini' | 'groq') => {
    setActiveAI(aiType);
    if (currentConversation) {
      // Update conversation AI type
      const updatedConversation = { ...currentConversation, aiType };
      conversationService.updateConversationSettings(currentConversation.id, {
        enableRAG: config.enableRAG,
        enableCrossVerification: config.enableCrossVerification,
      });
    }
  }, [currentConversation, conversationService, config.enableRAG, config.enableCrossVerification]);

  return {
    messages,
    isLoading,
    error,
    activeAI,
    setActiveAI: switchAI,
    sendMessage,
    uploadFile,
    clearMessages,
    clearKnowledgeBase,
    createNewConversation,
    ragStats,
  };
};
