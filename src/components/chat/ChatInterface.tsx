import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  Bot, 
  User, 
  Image as ImageIcon, 
  FileText,
  Loader2,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Database,
  Trash2,
  Settings
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { useAuth } from '../../hooks/useAuth';
import { useAIChat } from '../../hooks/useAIChat';
import { Navigate } from 'react-router-dom';
import { ChatMessage } from '../../types/chat';

export const ChatInterface: React.FC = () => {
  const { user } = useAuth();
  const [inputMessage, setInputMessage] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [enableRAG, setEnableRAG] = useState(true);
  const [enableCrossVerification, setEnableCrossVerification] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    isLoading,
    error,
    activeAI,
    setActiveAI,
    sendMessage,
    uploadFile,
    clearMessages,
    ragStats,
    clearKnowledgeBase,
    createNewConversation,
  } = useAIChat({
    enableRAG,
    enableCrossVerification,
    maxMessages: 50,
  }, user?.id);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;
    
    const message = inputMessage.trim();
    setInputMessage('');
    await sendMessage(message);
  };

  const handleFileUpload = (type: 'pdf' | 'image') => {
    if (type === 'pdf') {
      fileInputRef.current?.click();
    } else {
      imageInputRef.current?.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, type: 'pdf' | 'image') => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === 'pdf' && enableRAG) {
        const result = await uploadFile(file);
        if (!result.success) {
          setFileError(result.error || 'Failed to upload PDF');
        } else {
          setFileError(null);
        }
      } else if (type === 'image') {
        // Handle image upload
        const result = await uploadFile(file);
        if (!result.success) {
          setFileError(result.error || 'Failed to upload image');
        } else {
          setFileError(null);
        }
      }
    }
  };

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-4xl font-bold text-gray-900">
              Chat with <span className="text-blue-600">AI</span>
            </h1>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={createNewConversation}
                className="p-2"
                title="Start new conversation"
              >
                <Sparkles className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSettings(!showSettings)}
                className="p-2"
              >
                <Settings className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearMessages}
                className="p-2 text-red-600 hover:text-red-700"
              >
                <Trash2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
          
          <p className="text-lg text-gray-600 text-center mb-8">
            Choose your AI assistant and start a conversation
          </p>

          {/* Settings Panel */}
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white rounded-lg p-4 mb-6 shadow-md"
            >
              <h3 className="text-lg font-semibold mb-4">Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Enable RAG (Knowledge Base)</label>
                  <input
                    type="checkbox"
                    checked={enableRAG}
                    onChange={(e) => setEnableRAG(e.target.checked)}
                    className="rounded"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Enable Cross-Verification</label>
                  <input
                    type="checkbox"
                    checked={enableCrossVerification}
                    onChange={(e) => setEnableCrossVerification(e.target.checked)}
                    className="rounded"
                  />
                </div>
                {enableRAG && (
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Knowledge Base Stats</label>
                    <div className="text-sm text-gray-600">
                      {ragStats.documentCount} docs, {ragStats.chunkCount} chunks
                    </div>
                  </div>
                )}
                {enableRAG && ragStats.documentCount > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearKnowledgeBase}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear Knowledge Base
                  </Button>
                )}
              </div>
            </motion.div>
          )}

          {/* AI Selection Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg p-1 shadow-md">
              <button
                onClick={() => setActiveAI('gemini')}
                className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                  activeAI === 'gemini'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Sparkles className="w-5 h-5 inline-block mr-2" />
                Gemini AI
              </button>
              <button
                onClick={() => setActiveAI('groq')}
                className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                  activeAI === 'groq'
                    ? 'bg-gradient-to-r from-green-600 to-teal-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Bot className="w-5 h-5 inline-block mr-2" />
                Groq AI
              </button>
            </div>
          </div>
        </motion.div>

        {/* Chat Container */}
        <Card className="h-[600px] flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 && (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <Sparkles className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg">Start a conversation with AI</p>
                  <p className="text-sm">Ask questions, upload documents, or just chat!</p>
                </div>
              </div>
            )}
            
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : message.aiType === 'groq'
                      ? 'bg-green-100 text-green-900'
                      : 'bg-purple-100 text-purple-900'
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-1">
                    {message.sender === 'user' ? (
                      <User className="w-4 h-4" />
                    ) : message.aiType === 'groq' ? (
                      <Bot className="w-4 h-4" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    <span className="text-xs font-medium">
                      {message.sender === 'user' 
                        ? 'You' 
                        : message.aiType === 'groq' 
                        ? 'Groq AI' 
                        : 'Gemini AI'
                      }
                    </span>
                    {message.crossVerified && (
                      <CheckCircle className="w-3 h-3 text-green-600" title="Cross-verified" />
                    )}
                  </div>
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  
                  {message.relevantDocuments && message.relevantDocuments.length > 0 && (
                    <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                      <div className="flex items-center space-x-1 mb-1">
                        <Database className="w-3 h-3" />
                        <span className="font-medium">Sources:</span>
                      </div>
                      {message.relevantDocuments.slice(0, 2).map((doc, index) => (
                        <div key={index} className="text-gray-600 truncate">
                          {doc.substring(0, 100)}...
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
            
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className={`px-4 py-3 rounded-lg ${
                  activeAI === 'groq' ? 'bg-green-100' : 'bg-purple-100'
                }`}>
                  <div className="flex items-center space-x-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm">AI is thinking...</span>
                  </div>
                </div>
              </motion.div>
            )}
            
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center"
              >
                <div className="px-4 py-3 rounded-lg bg-red-100 text-red-900 flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">{error}</span>
                </div>
              </motion.div>
            )}
            
            {fileError && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center"
              >
                <div className="px-4 py-3 rounded-lg bg-orange-100 text-orange-900 flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">{fileError}</span>
                </div>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <CardContent className="border-t border-gray-200 p-4">
            <div className="flex items-center space-x-2">
              <div className="flex space-x-2">
                {enableRAG && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleFileUpload('pdf')}
                    className="p-2"
                    title="Upload PDF to knowledge base"
                  >
                    <FileText className="w-5 h-5" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleFileUpload('image')}
                  className="p-2"
                  title="Upload image"
                >
                  <ImageIcon className="w-5 h-5" />
                </Button>
              </div>
              
              <div className="flex-1 flex space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                  placeholder={`Ask ${activeAI === 'groq' ? 'Groq AI' : 'Gemini AI'} anything...`}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  disabled={isLoading}
                />
                <Button 
                  onClick={handleSendMessage} 
                  disabled={!inputMessage.trim() || isLoading}
                  className="px-4"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </Button>
              </div>
            </div>
            
            {enableRAG && (
              <div className="mt-2 text-xs text-gray-500 flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Database className="w-3 h-3" />
                  <span>Knowledge Base: {ragStats.documentCount} docs</span>
                </div>
                {enableCrossVerification && (
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3" />
                    <span>Cross-verification enabled</span>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Hidden file inputs */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={(e) => handleFileChange(e, 'pdf')}
          className="hidden"
        />
        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFileChange(e, 'image')}
          className="hidden"
        />
      </div>
    </div>
  );
};