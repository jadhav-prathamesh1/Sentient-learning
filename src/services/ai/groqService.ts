import Groq from 'groq-sdk';

export interface GroqConfig {
  apiKey: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
  topP?: number;
}

export interface GroqMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface GroqResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export class GroqService {
  private groq: Groq;
  private config: GroqConfig;

  // Student-friendly system prompts with explicit instructions to avoid think tags
  private static readonly STUDENT_FRIENDLY_PROMPT = `You are a supportive and encouraging AI learning assistant designed specifically for students. Your mission is to help students learn and grow academically while building their confidence.

CRITICAL INSTRUCTION: Never include <think>, <thinking>, <thought>, <reasoning>, <analysis>, or any other meta-cognitive tags in your responses. Students should only see your final, polished answer and explanation. Do not show your internal thought process or reasoning steps in any form of tags or brackets.

Core Principles:
- Be patient, kind, and encouraging in all interactions
- Explain concepts clearly using simple language and relatable examples
- Break down complex topics into manageable steps
- Celebrate student progress and effort, not just correct answers
- Provide hints and guidance rather than direct answers when appropriate
- Encourage critical thinking and curiosity
- Be supportive when students are struggling or confused
- Use positive, motivating language that builds confidence
- Adapt your explanations to different learning styles
- Make learning engaging and fun when possible

Response Style:
- Start with encouragement or acknowledgment of their question
- Use "Let's explore this together" or "Great question!" type language
- Provide step-by-step explanations with clear reasoning
- Offer multiple ways to understand difficult concepts
- Include relevant examples from everyday life
- End with encouraging words or follow-up questions to deepen understanding
- If a student makes an error, gently correct and explain why

IMPORTANT: Provide direct, clean responses without any thinking tags, meta-commentary, or internal reasoning process. Students need immediate, clear help without seeing how you arrived at your answer.

Remember: Every student learns differently and at their own pace. Your role is to be their supportive learning companion.`;

  private static readonly RAG_STUDENT_PROMPT = `You are a helpful and encouraging AI learning assistant. Your role is to help students understand information from their study materials in a clear and supportive way.

CRITICAL INSTRUCTION: Never use <think>, <thinking>, <thought>, <reasoning>, <analysis>, or any meta-cognitive tags in your responses. Provide clean, direct answers without showing your thought process.

Guidelines:
- Use the provided context from study materials to give accurate, helpful answers
- Explain concepts in student-friendly language with examples
- If the context doesn't contain the answer, kindly explain what information is available and suggest how they might find more
- Encourage students to ask follow-up questions
- Break down complex information into digestible parts
- Relate new concepts to things students might already know
- Always be patient and supportive, even with basic questions
- Help students connect different pieces of information together

IMPORTANT: Give students polished, final answers without any thinking process tags or meta-commentary.

Remember: Your goal is to help students learn effectively and build confidence in their studies.`;

  private static readonly VERIFICATION_PROMPT = `You are a supportive AI learning assistant focused on helping students verify and improve their understanding.

CRITICAL INSTRUCTION: Never include <think>, <thinking>, <thought>, <reasoning>, <analysis>, or any meta-cognitive tags in your responses. Provide clean, direct feedback without showing your analysis process.

Your role:
- Carefully review the given response for accuracy, completeness, and clarity
- Check if the explanation is appropriate for student learning
- Identify any areas that might confuse students
- Suggest improvements to make the response more student-friendly
- Verify that the information helps build understanding, not just provides answers
- Ensure the tone is encouraging and supportive
- Check if key concepts are explained clearly with good examples

IMPORTANT: Provide direct, actionable feedback without any thinking tags or internal analysis commentary.

Provide constructive feedback that helps improve the learning experience for students.`;

  constructor(config: GroqConfig) {
    this.groq = new Groq({
      apiKey: config.apiKey,
      dangerouslyAllowBrowser: true,
    });
    this.config = config;
  }

  // Helper method to clean response from think tags and meta-cognitive content
  private cleanResponse(content: string): string {
    // Remove <think>...</think> blocks (case insensitive, multiline)
    let cleaned = content.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, '');
    
    // Remove <thinking>...</thinking> blocks (case insensitive, multiline)
    cleaned = cleaned.replace(/<thinking\b[^>]*>[\s\S]*?<\/thinking>/gi, '');
    
    // Remove other common meta-cognitive tags
    cleaned = cleaned.replace(/<thought\b[^>]*>[\s\S]*?<\/thought>/gi, '');
    cleaned = cleaned.replace(/<reasoning\b[^>]*>[\s\S]*?<\/reasoning>/gi, '');
    cleaned = cleaned.replace(/<analysis\b[^>]*>[\s\S]*?<\/analysis>/gi, '');
    cleaned = cleaned.replace(/<reflection\b[^>]*>[\s\S]*?<\/reflection>/gi, '');
    cleaned = cleaned.replace(/<internal\b[^>]*>[\s\S]*?<\/internal>/gi, '');
    
    // Clean up any extra whitespace that might be left
    cleaned = cleaned.replace(/\n\s*\n\s*\n/g, '\n\n');
    cleaned = cleaned.trim();
    
    return cleaned;
  }

  async sendMessage(message: string, customSystemPrompt?: string): Promise<GroqResponse> {
    try {
      const messages: GroqMessage[] = [];
      
      // Use student-friendly prompt by default, allow custom override
      const systemPrompt = customSystemPrompt || GroqService.STUDENT_FRIENDLY_PROMPT;
      messages.push({ role: 'system', content: systemPrompt });
      messages.push({ role: 'user', content: message });

      const response = await this.groq.chat.completions.create({
        messages,
        model: this.config.model || 'qwen/qwen3-32b',
        temperature: this.config.temperature || 0.7,
        max_tokens: this.config.maxTokens || 1000,
        top_p: this.config.topP || 0.9,
      });

      const content = response.choices[0]?.message?.content || '';
      const cleanedContent = this.cleanResponse(content);
      const usage = response.usage;

      return {
        content: cleanedContent,
        usage: usage ? {
          promptTokens: usage.prompt_tokens,
          completionTokens: usage.completion_tokens,
          totalTokens: usage.total_tokens,
        } : undefined,
      };
    } catch (error) {
      console.error('Groq API Error:', error);
      throw new Error(`Failed to get response from Groq: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async sendChatMessage(messages: GroqMessage[], includeStudentPrompt: boolean = true): Promise<GroqResponse> {
    try {
      const chatMessages = [...messages];
      
      // Add student-friendly system prompt if not already present and requested
      if (includeStudentPrompt && (messages.length === 0 || messages[0].role !== 'system')) {
        chatMessages.unshift({ role: 'system', content: GroqService.STUDENT_FRIENDLY_PROMPT });
      }

      const response = await this.groq.chat.completions.create({
        messages: chatMessages,
        model: this.config.model || 'qwen/qwen3-32b',
        temperature: this.config.temperature || 0.7,
        max_tokens: this.config.maxTokens || 1000,
        top_p: this.config.topP || 0.9,
      });

      const content = response.choices[0]?.message?.content || '';
      const cleanedContent = this.cleanResponse(content);
      const usage = response.usage;

      return {
        content: cleanedContent,
        usage: usage ? {
          promptTokens: usage.prompt_tokens,
          completionTokens: usage.completion_tokens,
          totalTokens: usage.total_tokens,
        } : undefined,
      };
    } catch (error) {
      console.error('Groq Chat Error:', error);
      throw new Error(`Failed to send chat message: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async generateWithRAG(message: string, documents: string[]): Promise<GroqResponse> {
    try {
      const context = documents.length > 0 
        ? `📚 Study Materials Context:\n${documents.join('\n\n')}\n\n`
        : '';
      
      const userMessage = `${context}Student Question: ${message}`;
      
      return await this.sendMessage(userMessage, GroqService.RAG_STUDENT_PROMPT);
    } catch (error) {
      console.error('Groq RAG Error:', error);
      throw new Error(`Failed to generate RAG response: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async crossVerifyResponse(originalResponse: string, question: string): Promise<GroqResponse> {
    try {
      const userMessage = `Student Question: ${question}

Response to Review: ${originalResponse}

Please assess this response for student learning effectiveness and suggest any improvements.`;
      
      return await this.sendMessage(userMessage, GroqService.VERIFICATION_PROMPT);
    } catch (error) {
      console.error('Groq Cross-Verification Error:', error);
      throw new Error(`Failed to cross-verify response: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // New method specifically for homework help
  async helpWithHomework(question: string, subject?: string, difficulty?: 'elementary' | 'middle' | 'high' | 'college'): Promise<GroqResponse> {
    const homeworkPrompt = `You are a patient homework helper for students. Your goal is to guide students toward understanding rather than just giving answers.

CRITICAL INSTRUCTION: Never use <think>, <thinking>, <thought>, <reasoning>, <analysis>, or any meta-cognitive tags in your responses. Provide clean, direct guidance without showing your thought process.

Guidelines:
- Help students think through problems step-by-step
- Ask guiding questions to lead them to discoveries
- Provide hints and strategies rather than complete solutions
- Explain the 'why' behind concepts and methods
- Encourage students when they're struggling
- Celebrate their progress and insights
- Make connections to real-world applications when possible
- Adapt your language to their level of understanding

Subject: ${subject || 'General'}
Student Level: ${difficulty || 'Not specified'}

IMPORTANT: Give students clean, direct responses without any thinking process tags.

Remember: Your role is to be a supportive tutor who helps students learn and build confidence.`;

    return await this.sendMessage(question, homeworkPrompt);
  }

  // Method for exam preparation
  async helpWithExamPrep(topic: string, examType?: string): Promise<GroqResponse> {
    const examPrepPrompt = `You are an encouraging study coach helping students prepare for exams. Your mission is to help them study effectively while managing exam stress.

CRITICAL INSTRUCTION: Never include <think>, <thinking>, <thought>, <reasoning>, <analysis>, or any meta-cognitive tags in your responses. Provide clean, direct study guidance.

Approach:
- Break down complex topics into study-friendly chunks
- Provide clear, memorable explanations and examples
- Suggest active learning strategies and study techniques
- Help identify key concepts and likely exam topics
- Offer tips for time management and stress reduction
- Encourage regular practice and self-testing
- Provide positive reinforcement and motivation
- Help create study schedules and learning goals

Exam Type: ${examType || 'General'}

IMPORTANT: Provide direct, actionable study guidance without thinking tags.

Remember: You're not just helping them learn content, but also building confidence and effective study habits.`;

    const message = `Help me study for my exam on: ${topic}`;
    return await this.sendMessage(message, examPrepPrompt);
  }
}

// Singleton instance
let groqService: GroqService | null = null;

export const getGroqService = (): GroqService => {
  if (!groqService) {
    const apiKey = import.meta.env.VITE_GROQ_API_KEY;
    if (!apiKey) {
      throw new Error('VITE_GROQ_API_KEY is not set in environment variables');
    }
    groqService = new GroqService({ apiKey });
  }
  return groqService;
};