export interface Document {
  id: string;
  content: string;
  metadata?: {
    title?: string;
    source?: string;
    type?: string;
    timestamp?: Date;
  };
}

export interface Chunk {
  id: string;
  content: string;
  documentId: string;
  metadata?: Record<string, any>;
  embedding?: number[];
}

export interface SearchResult {
  chunk: Chunk;
  score: number;
}

export interface RAGConfig {
  chunkSize: number;
  chunkOverlap: number;
  maxResults: number;
  similarityThreshold: number;
}

export class RAGService {
  private documents: Map<string, Document> = new Map();
  private chunks: Map<string, Chunk> = new Map();
  private documentChunks: Map<string, string[]> = new Map();
  private config: RAGConfig;

  constructor(config?: Partial<RAGConfig>) {
    this.config = {
      chunkSize: config?.chunkSize || 500,
      chunkOverlap: config?.chunkOverlap || 50,
      maxResults: config?.maxResults || 3,
      similarityThreshold: config?.similarityThreshold || 0.1,
      ...config,
    };
  }

  // Add document to knowledge base
  addDocument(document: Document): void {
    this.documents.set(document.id, document);
    this.chunkDocument(document);
  }

  // Add multiple documents
  addDocuments(documents: Document[]): void {
    documents.forEach(doc => this.addDocument(doc));
  }

  // Chunk a document into smaller pieces
  private chunkDocument(document: Document): void {
    const chunks = this.splitTextIntoChunks(document.content, this.config.chunkSize, this.config.chunkOverlap);
    const chunkIds: string[] = [];

    chunks.forEach((chunkContent, index) => {
      const chunkId = `${document.id}_chunk_${index}`;
      const chunk: Chunk = {
        id: chunkId,
        content: chunkContent,
        documentId: document.id,
        metadata: {
          ...document.metadata,
          chunkIndex: index,
          totalChunks: chunks.length,
        },
      };

      this.chunks.set(chunkId, chunk);
      chunkIds.push(chunkId);
    });

    this.documentChunks.set(document.id, chunkIds);
  }

  // Split text into chunks with overlap
  private splitTextIntoChunks(text: string, chunkSize: number, overlap: number): string[] {
    const chunks: string[] = [];
    let start = 0;

    while (start < text.length) {
      const end = Math.min(start + chunkSize, text.length);
      let chunk = text.slice(start, end);

      // Try to break at sentence boundary
      if (end < text.length) {
        const lastSentenceEnd = chunk.lastIndexOf('.');
        const lastQuestionEnd = chunk.lastIndexOf('?');
        const lastExclamationEnd = chunk.lastIndexOf('!');
        const lastNewline = chunk.lastIndexOf('\n');

        const breakPoint = Math.max(lastSentenceEnd, lastQuestionEnd, lastExclamationEnd, lastNewline);
        
        if (breakPoint > chunkSize * 0.5) { // Only break if we're not losing too much content
          chunk = chunk.slice(0, breakPoint + 1);
        }
      }

      chunks.push(chunk.trim());
      start = start + chunk.length - overlap;
    }

    return chunks.filter(chunk => chunk.length > 0);
  }

  // Simple text similarity (cosine similarity for word vectors)
  private calculateSimilarity(text1: string, text2: string): number {
    const words1 = this.preprocessText(text1);
    const words2 = this.preprocessText(text2);
    
    const vector1 = this.createWordVector(words1);
    const vector2 = this.createWordVector(words2);
    
    return this.cosineSimilarity(vector1, vector2);
  }

  // Preprocess text for similarity calculation
  private preprocessText(text: string): string[] {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(word => word.length > 2);
  }

  // Create word vector (simple bag of words)
  private createWordVector(words: string[]): Map<string, number> {
    const vector = new Map<string, number>();
    words.forEach(word => {
      vector.set(word, (vector.get(word) || 0) + 1);
    });
    return vector;
  }

  // Calculate cosine similarity
  private cosineSimilarity(vector1: Map<string, number>, vector2: Map<string, number>): number {
    const allWords = new Set([...vector1.keys(), ...vector2.keys()]);
    let dotProduct = 0;
    let norm1 = 0;
    let norm2 = 0;

    allWords.forEach(word => {
      const v1 = vector1.get(word) || 0;
      const v2 = vector2.get(word) || 0;
      dotProduct += v1 * v2;
      norm1 += v1 * v1;
      norm2 += v2 * v2;
    });

    if (norm1 === 0 || norm2 === 0) return 0;
    return dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
  }

  // Search for relevant chunks
  search(query: string): SearchResult[] {
    const results: SearchResult[] = [];
    const queryWords = this.preprocessText(query);

    this.chunks.forEach(chunk => {
      const similarity = this.calculateSimilarity(query, chunk.content);
      
      if (similarity >= this.config.similarityThreshold) {
        results.push({
          chunk,
          score: similarity,
        });
      }
    });

    // Sort by similarity score (descending)
    results.sort((a, b) => b.score - a.score);

    // Return top results
    return results.slice(0, this.config.maxResults);
  }

  // Get relevant documents for a query
  getRelevantDocuments(query: string): string[] {
    const searchResults = this.search(query);
    return searchResults.map(result => result.chunk.content);
  }

  // Get document by ID
  getDocument(id: string): Document | undefined {
    return this.documents.get(id);
  }

  // Get all documents
  getAllDocuments(): Document[] {
    return Array.from(this.documents.values());
  }

  // Remove document
  removeDocument(id: string): boolean {
    const document = this.documents.get(id);
    if (!document) return false;

    // Remove all chunks for this document
    const chunkIds = this.documentChunks.get(id) || [];
    chunkIds.forEach(chunkId => this.chunks.delete(chunkId));
    this.documentChunks.delete(id);

    // Remove document
    return this.documents.delete(id);
  }

  // Clear all data
  clear(): void {
    this.documents.clear();
    this.chunks.clear();
    this.documentChunks.clear();
  }

  // Get statistics
  getStats(): { documentCount: number; chunkCount: number; totalContentLength: number } {
    const documentCount = this.documents.size;
    const chunkCount = this.chunks.size;
    const totalContentLength = Array.from(this.documents.values())
      .reduce((total, doc) => total + doc.content.length, 0);

    return {
      documentCount,
      chunkCount,
      totalContentLength,
    };
  }
}

// Singleton instance
let ragService: RAGService | null = null;

export const getRAGService = (): RAGService => {
  if (!ragService) {
    ragService = new RAGService();
  }
  return ragService;
};
