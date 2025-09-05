# AI Chat Interface Setup Guide

## Overview
This AI Chat Interface provides seamless integration with Gemini and Groq AI services, featuring RAG (Retrieval-Augmented Generation) capabilities, file upload support, and conversation storage.

## Features
- 🤖 Dual AI Support: Gemini and Groq AI models
- 📚 RAG Integration: Upload PDFs and documents to knowledge base
- 🖼️ Image Support: Upload and process images
- 💬 Conversation Storage: Persistent chat history
- 🔄 Cross-Verification: Verify responses between AI models
- 📱 Responsive UI: Modern, student-friendly interface

## Setup Instructions

### 1. Environment Configuration
Create a `.env` file in the project root with the following variables:

```env
# AI Service API Keys
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_GROQ_API_KEY=your_groq_api_key_here

# Optional: Configure other settings
VITE_APP_NAME=AI Chat Assistant
VITE_APP_VERSION=1.0.0
```

### 2. API Keys Setup

#### Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Create a new project or select existing one
3. Generate an API key
4. Copy the key to your `.env` file

#### Groq API Key
1. Visit [Groq Console](https://console.groq.com/)
2. Sign up or log in
3. Create an API key
4. Copy the key to your `.env` file

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the Application
```bash
npm run dev
```

## File Structure
```
src/
├── components/
│   └── chat/
│       └── ChatInterface.tsx    # Main chat component
├── hooks/
│   └── useAIChat.ts            # AI chat logic hook
├── services/
│   ├── ai/
│   │   ├── aiService.ts        # Main AI service
│   │   ├── geminiService.ts    # Gemini integration
│   │   └── groqService.ts      # Groq integration
│   ├── rag/
│   │   └── ragService.ts       # RAG functionality
│   ├── storage/
│   │   └── conversationService.ts # Chat storage
│   └── file/
│       └── fileProcessor.ts    # File processing
└── types/
    └── chat.ts                 # Type definitions
```

## Usage

### Basic Chat
1. Select your preferred AI model (Gemini or Groq)
2. Type your message in the input field
3. Press Enter or click Send

### File Upload
1. Click the PDF icon to upload documents to knowledge base
2. Click the image icon to upload images
3. Files are processed and added to the RAG system

### Settings
- **Enable RAG**: Toggle knowledge base integration
- **Cross-Verification**: Verify responses between AI models
- **Knowledge Base Stats**: View uploaded documents and chunks

## Supported File Types
- **PDFs**: Text extraction and knowledge base integration
- **Images**: JPEG, PNG, GIF, WebP (basic support)
- **Text Files**: Plain text, Markdown

## Troubleshooting

### Common Issues
1. **API Key Errors**: Ensure your `.env` file has valid API keys
2. **File Upload Fails**: Check file size (max 10MB) and type
3. **RAG Not Working**: Ensure RAG is enabled in settings

### Error Messages
- `VITE_GEMINI_API_KEY is not set`: Add Gemini API key to `.env`
- `VITE_GROQ_API_KEY is not set`: Add Groq API key to `.env`
- `File size exceeds limit`: Reduce file size or increase limit in code

## Development Notes

### Adding New AI Models
1. Create a new service in `src/services/ai/`
2. Implement the required interface methods
3. Add to `aiService.ts` integration
4. Update the UI to include the new model

### Extending File Support
1. Add new file types to `FileProcessor.validateFile()`
2. Implement processing logic in `FileProcessor.processFile()`
3. Update the UI to handle new file types

### Customizing Prompts
- Edit system prompts in `geminiService.ts` and `groqService.ts`
- Modify RAG prompts for different use cases
- Add custom verification logic

## Security Notes
- Never commit `.env` files to version control
- Use environment variables for all sensitive data
- Validate file uploads on both client and server side
- Implement rate limiting for production use

## Performance Optimization
- Implement proper PDF parsing with `pdf-parse` library
- Add image OCR capabilities for better image processing
- Use streaming responses for long AI generations
- Implement conversation pagination for large chat histories
