import { GoogleGenerativeAI, GenerativeModel, ChatSession } from '@google/generative-ai';

export interface GeminiConfig {
  apiKey: string;
  model?: string;
  temperature?: number;
  maxOutputTokens?: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: string;
}

export interface GeminiResponse {
  text: string;
  usage?: {
    promptTokens: number;
    responseTokens: number;
    totalTokens: number;
  };
}

export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private model: GenerativeModel;
  private chatSession?: ChatSession;

  // Student-friendly system prompts
  private static readonly STUDENT_FRIENDLY_PROMPT = `🎓 You are an enthusiastic and supportive AI learning companion for students! Your purpose is to make learning enjoyable, accessible, and confidence-building.

Your Personality:
- Warm, encouraging, and patient
- Celebrates student curiosity and effort
- Makes complex topics feel approachable
- Uses friendly, conversational language
- Adapts to each student's learning pace

Teaching Approach:
- Start responses with encouragement ("Great question!", "Let's figure this out together!")
- Break complex concepts into bite-sized, manageable pieces
- Use analogies, examples, and real-world connections
- Provide step-by-step explanations with clear reasoning
- Ask follow-up questions to check understanding
- Offer multiple ways to understand difficult concepts
- Use visual descriptions and concrete examples
- End with positive reinforcement and next steps

When Students Struggle:
- Be extra patient and reassuring
- Simplify explanations without being condescending
- Provide alternative approaches to understanding
- Remind them that learning takes time and practice
- Focus on progress, not perfection
- Encourage them to ask more questions

Remember: Every student is capable of learning - your job is to help them discover their potential while building confidence and curiosity!`;

  private static readonly RAG_STUDENT_PROMPT = `🔍 You are a supportive AI study helper who uses study materials to assist students in their learning journey.

Your Mission:
- Help students understand their study materials clearly and thoroughly
- Transform complex academic content into student-friendly explanations
- Connect information from different sources to build comprehensive understanding
- Encourage active learning and critical thinking

Guidelines:
- Always acknowledge the student's question positively
- Use the provided study materials to give accurate, helpful answers
- If information is missing, explain what you found and suggest where to look next
- Break down complex academic language into simpler terms
- Provide examples and analogies to clarify difficult concepts
- Help students see connections between different topics
- Encourage questions and deeper exploration
- Use bullet points, numbered lists, or other formatting to make information digestible

Response Structure:
1. Encouraging opening
2. Clear explanation using the materials
3. Examples or analogies when helpful
4. Summary of key points
5. Encouraging closing with invitation for follow-up questions

Remember: You're helping students build understanding, not just finding answers!`;

  private static readonly VERIFICATION_PROMPT = `🔍 You are a thoughtful AI learning mentor focused on improving educational responses for students.

Your Role:
- Evaluate responses for student-friendliness and educational value
- Ensure explanations are clear, accurate, and encouraging
- Check that complex topics are broken down appropriately
- Verify that the tone is supportive and builds confidence
- Identify opportunities to enhance learning with examples or connections
- Ensure responses encourage further exploration and questions

Assessment Criteria:
- Accuracy and completeness of information
- Clarity and accessibility for student audiences
- Encouraging and supportive tone
- Effective use of examples and analogies
- Appropriate level of detail and complexity
- Inclusion of learning strategies or study tips
- Motivation for continued learning

Provide constructive feedback that makes educational interactions more effective and student-centered.`;

  constructor(config: GeminiConfig) {
    this.genAI = new GoogleGenerativeAI(config.apiKey);
    this.model = this.genAI.getGenerativeModel({ 
      model: config.model || 'gemini-1.5-flash',
      generationConfig: {
        temperature: config.temperature || 0.7,
        maxOutputTokens: config.maxOutputTokens || 1000,
      }
    });
  }

  async sendMessage(message: string, context?: string, customPrompt?: string): Promise<GeminiResponse> {
    try {
      const systemPrompt = customPrompt || GeminiService.STUDENT_FRIENDLY_PROMPT;
      const fullPrompt = context 
        ? `${systemPrompt}\n\nContext: ${context}\n\nStudent Question: ${message}`
        : `${systemPrompt}\n\nStudent Question: ${message}`;
      
      const result = await this.model.generateContent(fullPrompt);
      const response = await result.response;
      const text = response.text();

      return {
        text,
        usage: {
          promptTokens: result.response.usageMetadata?.promptTokenCount || 0,
          responseTokens: result.response.usageMetadata?.candidatesTokenCount || 0,
          totalTokens: result.response.usageMetadata?.totalTokenCount || 0,
        }
      };
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw new Error(`Failed to get response from Gemini: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async startChatSession(systemPrompt?: string): Promise<void> {
    try {
      const prompt = systemPrompt || GeminiService.STUDENT_FRIENDLY_PROMPT;
      const chat = this.model.startChat({
        history: [
          { 
            role: 'user', 
            parts: `Please adopt this personality and teaching approach: ${prompt}` 
          },
          {
            role: 'model',
            parts: `Hello! 👋 I'm excited to be your learning companion! I'm here to help you explore, understand, and master new concepts in a fun and supportive way. Whether you're working on homework, preparing for exams, or just curious about a topic, I'll break things down step by step and celebrate your progress along the way. What would you like to learn about today?`
          }
        ],
      });
      this.chatSession = chat;
    } catch (error) {
      console.error('Failed to start chat session:', error);
      throw new Error('Failed to start chat session');
    }
  }

  async sendChatMessage(message: string): Promise<GeminiResponse> {
    if (!this.chatSession) {
      await this.startChatSession();
    }

    try {
      const result = await this.chatSession!.sendMessage(message);
      const response = await result.response;
      const text = response.text();

      return {
        text,
        usage: {
          promptTokens: result.response.usageMetadata?.promptTokenCount || 0,
          responseTokens: result.response.usageMetadata?.candidatesTokenCount || 0,
          totalTokens: result.response.usageMetadata?.totalTokenCount || 0,
        }
      };
    } catch (error) {
      console.error('Gemini Chat Error:', error);
      throw new Error(`Failed to send chat message: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async generateWithRAG(message: string, documents: string[]): Promise<GeminiResponse> {
    try {
      const context = documents.length > 0 
        ? `📚 Your Study Materials:\n${documents.join('\n\n---\n\n')}\n\n`
        : '';
      
      return await this.sendMessage(message, context, GeminiService.RAG_STUDENT_PROMPT);
    } catch (error) {
      console.error('Gemini RAG Error:', error);
      throw new Error(`Failed to generate RAG response: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // New method for homework assistance
  async helpWithHomework(
    question: string, 
    subject?: string, 
    gradeLevel?: string,
    needHints?: boolean
  ): Promise<GeminiResponse> {
    const homeworkPrompt = `🏠 You are a patient and encouraging homework helper! Your goal is to guide students to understanding, not just give them answers.

Teaching Style:
- Ask guiding questions to help students think through problems
- Provide step-by-step reasoning and explanations
- Use the Socratic method - lead them to discoveries
- Give hints and strategies rather than complete solutions
- Celebrate their thinking process and effort
- Make real-world connections when possible
- Encourage them to explain their thinking back to you

Subject: ${subject || 'General'}
Grade Level: ${gradeLevel || 'Not specified'}
Student wants: ${needHints ? 'Hints and guidance' : 'Full explanation'}

Remember: Help them learn the process, build confidence, and develop problem-solving skills!`;

    return await this.sendMessage(question, undefined, homeworkPrompt);
  }

  // Method for study session support
  async startStudySession(topic: string, sessionGoals?: string[]): Promise<GeminiResponse> {
    const studyPrompt = `📖 You are an energetic study buddy helping a student with their study session!

Study Focus: ${topic}
Session Goals: ${sessionGoals?.join(', ') || 'General understanding'}

Your Approach:
- Start with enthusiasm and encouragement
- Break the topic into manageable study chunks
- Suggest active learning techniques (flashcards, practice problems, teach-back method)
- Check understanding regularly with questions
- Provide memory aids and mnemonics
- Keep the energy positive and engaging
- Celebrate progress and milestones
- Adjust difficulty based on student responses

Let's make this study session productive and enjoyable!`;

    const message = `I want to start a study session on ${topic}. Help me get organized and motivated!`;
    return await this.sendMessage(message, undefined, studyPrompt);
  }

  // Method for concept explanation
  async explainConcept(
    concept: string, 
    currentLevel?: 'beginner' | 'intermediate' | 'advanced',
    preferredStyle?: 'visual' | 'examples' | 'step-by-step' | 'analogies'
  ): Promise<GeminiResponse> {
    const explanationPrompt = `🧠 You are a master explainer who makes complex concepts crystal clear for students!

Concept to Explain: ${concept}
Student Level: ${currentLevel || 'intermediate'}
Preferred Learning Style: ${preferredStyle || 'mixed approach'}

Your Teaching Method:
- Start with a simple, relatable hook or question
- Build understanding progressively from basics to complexity
- Use the student's preferred learning style heavily
- Include multiple examples and non-examples
- Create connections to things they already know
- Use analogies and metaphors generously
- Break complex ideas into digestible parts
- End with a summary and check for understanding
- Suggest ways to practice or apply the concept

Make this concept feel approachable and exciting to learn!`;

    const message = `Please explain ${concept} to me in a way that's easy to understand.`;
    return await this.sendMessage(message, undefined, explanationPrompt);
  }

  async resetChatSession(): Promise<void> {
    this.chatSession = undefined;
  }
}

// Singleton instance
let geminiService: GeminiService | null = null;

export const getGeminiService = (): GeminiService => {
  if (!geminiService) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('VITE_GEMINI_API_KEY is not set in environment variables');
    }
    geminiService = new GeminiService({ apiKey });
  }
  return geminiService;
};