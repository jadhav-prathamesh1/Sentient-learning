import { getGeminiService, GeminiResponse } from './geminiService';
import { getGroqService, GroqResponse } from './groqService';
import { getRAGService, Document } from '../rag/ragService';
import { FileProcessor } from '../file/fileProcessor';

export interface AIResponse {
  content: string;
  aiType: 'gemini' | 'groq';
  usage?: {
    promptTokens: number;
    responseTokens: number;
    totalTokens: number;
  };
  crossVerification?: {
    content: string;
    verified: boolean;
  };
  relevantDocuments?: string[];
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  aiType?: 'gemini' | 'groq';
  timestamp: Date;
  crossVerified?: boolean;
  relevantDocuments?: string[];
}

export class AIService {
  private geminiService = getGeminiService();
  private groqService = getGroqService();
  private ragService = getRAGService();

  // Generate response using Gemini with RAG
  async generateGeminiResponse(message: string, useRAG: boolean = true): Promise<AIResponse> {
    try {
      let relevantDocuments: string[] = [];
      
      if (useRAG) {
        relevantDocuments = this.ragService.getRelevantDocuments(message);
      }

      const response = await this.geminiService.generateWithRAG(message, relevantDocuments);
      
      return {
        content: response.text,
        aiType: 'gemini',
        usage: response.usage,
        relevantDocuments: relevantDocuments.length > 0 ? relevantDocuments : undefined,
      };
    } catch (error) {
      console.error('Gemini response generation failed:', error);
      throw error;
    }
  }

  // Generate response using Groq with RAG
  async generateGroqResponse(message: string, useRAG: boolean = true): Promise<AIResponse> {
    try {
      let relevantDocuments: string[] = [];
      
      if (useRAG) {
        relevantDocuments = this.ragService.getRelevantDocuments(message);
      }

      const response = await this.groqService.generateWithRAG(message, relevantDocuments);
      
      return {
        content: response.content,
        aiType: 'groq',
        usage: response.usage,
        relevantDocuments: relevantDocuments.length > 0 ? relevantDocuments : undefined,
      };
    } catch (error) {
      console.error('Groq response generation failed:', error);
      throw error;
    }
  }

  // Cross-verify Gemini response using Groq
  async crossVerifyResponse(originalResponse: string, question: string): Promise<AIResponse> {
    try {
      const verification = await this.groqService.crossVerifyResponse(originalResponse, question);
      
      return {
        content: originalResponse,
        aiType: 'gemini',
        crossVerification: {
          content: verification.content,
          verified: verification.content.toLowerCase().includes('correct') || 
                   verification.content.toLowerCase().includes('accurate'),
        },
      };
    } catch (error) {
      console.error('Cross-verification failed:', error);
      throw error;
    }
  }

  // Generate response with cross-verification
  async generateVerifiedResponse(message: string, useRAG: boolean = true): Promise<AIResponse> {
    try {
      // Generate primary response with Gemini
      const primaryResponse = await this.generateGeminiResponse(message, useRAG);
      
      // Cross-verify with Groq
      const verification = await this.groqService.crossVerifyResponse(
        primaryResponse.content, 
        message
      );

      return {
        ...primaryResponse,
        crossVerification: {
          content: verification.content,
          verified: verification.content.toLowerCase().includes('correct') || 
                   verification.content.toLowerCase().includes('accurate'),
        },
      };
    } catch (error) {
      console.error('Verified response generation failed:', error);
      throw error;
    }
  }

  // Add document to knowledge base
  addDocument(document: Document): void {
    this.ragService.addDocument(document);
  }

  // Add multiple documents
  addDocuments(documents: Document[]): void {
    this.ragService.addDocuments(documents);
  }

  // Search knowledge base
  searchKnowledgeBase(query: string): string[] {
    return this.ragService.getRelevantDocuments(query);
  }

  // Get RAG statistics
  getRAGStats() {
    return this.ragService.getStats();
  }

  // Clear knowledge base
  clearKnowledgeBase(): void {
    this.ragService.clear();
  }

  // Process file upload and add to knowledge base
  async processFileUpload(file: File): Promise<Document> {
    // Validate file first
    const validation = FileProcessor.validateFile(file);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    // Process the file
    const result = await FileProcessor.processFile(file);
    if (!result.success) {
      throw new Error(result.error);
    }

    // Create document
    const document: Document = {
      id: `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      content: result.content || '',
      metadata: {
        title: result.metadata?.fileName || file.name,
        source: 'file_upload',
        type: result.metadata?.fileType || file.type,
        timestamp: new Date(),
      },
    };

    this.addDocument(document);
    return document;
  }

  // Generate conversation summary
  async generateConversationSummary(messages: ChatMessage[]): Promise<string> {
    try {
      const conversationText = messages
        .map(msg => `${msg.sender}: ${msg.content}`)
        .join('\n');

      const summaryPrompt = `Please provide a concise summary of the following conversation:\n\n${conversationText}`;
      
      const response = await this.geminiService.sendMessage(summaryPrompt);
      return response.text;
    } catch (error) {
      console.error('Failed to generate conversation summary:', error);
      return 'Failed to generate summary';
    }
  }
}

// Singleton instance
let aiService: AIService | null = null;

export const getAIService = (): AIService => {
  if (!aiService) {
    aiService = new AIService();
  }
  return aiService;
};
