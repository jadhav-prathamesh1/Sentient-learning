export interface FileProcessorResult {
  success: boolean;
  content?: string;
  error?: string;
  metadata?: {
    fileName: string;
    fileSize: number;
    fileType: string;
    pages?: number;
  };
}

export class FileProcessor {
  // Process PDF files
  static async processPDF(file: File): Promise<FileProcessorResult> {
    try {
      // For now, we'll use a simple text extraction approach
      // In a production app, you'd want to use pdf-parse or pdfjs-dist
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      
      // Simple PDF text extraction (this is a basic implementation)
      // In production, use a proper PDF library like pdf-parse
      const text = await this.extractTextFromPDF(uint8Array);
      
      return {
        success: true,
        content: text,
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: `Failed to process PDF: ${error instanceof Error ? error.message : 'Unknown error'}`,
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
        },
      };
    }
  }

  // Process image files
  static async processImage(file: File): Promise<FileProcessorResult> {
    try {
      // For images, we'll return a base64 encoded string
      // In production, you'd want to use OCR or vision AI services
      const base64 = await this.fileToBase64(file);
      
      return {
        success: true,
        content: `[Image: ${file.name}]`, // Placeholder for now
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: `Failed to process image: ${error instanceof Error ? error.message : 'Unknown error'}`,
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
        },
      };
    }
  }

  // Process text files
  static async processText(file: File): Promise<FileProcessorResult> {
    try {
      const text = await file.text();
      
      return {
        success: true,
        content: text,
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: `Failed to process text file: ${error instanceof Error ? error.message : 'Unknown error'}`,
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
        },
      };
    }
  }

  // Main file processing method
  static async processFile(file: File): Promise<FileProcessorResult> {
    const fileType = file.type.toLowerCase();
    
    if (fileType === 'application/pdf') {
      return this.processPDF(file);
    } else if (fileType.startsWith('image/')) {
      return this.processImage(file);
    } else if (fileType.startsWith('text/')) {
      return this.processText(file);
    } else {
      return {
        success: false,
        error: `Unsupported file type: ${fileType}`,
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
        },
      };
    }
  }

  // Helper method to convert file to base64
  private static fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]); // Remove data:image/...;base64, prefix
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Basic PDF text extraction (placeholder implementation)
  private static async extractTextFromPDF(uint8Array: Uint8Array): Promise<string> {
    // This is a very basic implementation
    // In production, you should use pdf-parse or pdfjs-dist
    const text = new TextDecoder('utf-8').decode(uint8Array);
    
    // Extract text between BT and ET markers (PDF text objects)
    const textMatches = text.match(/BT[\s\S]*?ET/g);
    if (textMatches) {
      return textMatches
        .map(match => match.replace(/BT|ET/g, '').trim())
        .filter(t => t.length > 0)
        .join(' ');
    }
    
    // Fallback: return a message indicating PDF processing is needed
    return `[PDF Content: This PDF contains text that needs to be processed with a proper PDF library. File size: ${uint8Array.length} bytes]`;
  }

  // Validate file size and type
  static validateFile(file: File, maxSizeMB: number = 10): { valid: boolean; error?: string } {
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    
    if (file.size > maxSizeBytes) {
      return {
        valid: false,
        error: `File size exceeds ${maxSizeMB}MB limit`,
      };
    }

    const allowedTypes = [
      'application/pdf',
      'text/plain',
      'text/markdown',
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
    ];

    if (!allowedTypes.includes(file.type.toLowerCase())) {
      return {
        valid: false,
        error: `Unsupported file type: ${file.type}`,
      };
    }

    return { valid: true };
  }
}
