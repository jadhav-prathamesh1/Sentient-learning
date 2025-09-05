export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  aiType?: 'gemini' | 'groq';
  timestamp: Date;
  crossVerified?: boolean;
  relevantDocuments?: string[];
}

export interface AIChatConfig {
  enableRAG: boolean;
  enableCrossVerification: boolean;
  maxMessages: number;
}

export interface RAGStats {
  documentCount: number;
  chunkCount: number;
  totalContentLength: number;
}

export interface FileUploadResult {
  success: boolean;
  documentId?: string;
  error?: string;
}
