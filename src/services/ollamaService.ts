import { OllamaRequest, OllamaResponse, OllamaMessage } from '../types';

export class OllamaService {
  private apiEndpoint: string;

  constructor(apiEndpoint: string) {
    this.apiEndpoint = apiEndpoint;
  }

  async *streamChat(
    model: string,
    messages: OllamaMessage[],
    temperature: number = 0.7,
    systemPrompt?: string
  ): AsyncGenerator<string, void, unknown> {
    const requestBody: OllamaRequest = {
      model,
      messages: systemPrompt 
        ? [{ role: 'system', content: systemPrompt }, ...messages]
        : messages,
      stream: true,
      options: {
        temperature,
      },
    };

    try {
      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No response body reader available');
      }

      const decoder = new TextDecoder();
      let buffer = '';

      try {
        while (true) {
          const { done, value } = await reader.read();
          
          if (done) break;
          
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (line.trim() === '') continue;
            
            try {
              const data = JSON.parse(line) as OllamaResponse;
              if (data.message?.content) {
                yield data.message.content;
              }
              if (data.done) {
                return;
              }
            } catch (parseError) {
              console.warn('Failed to parse JSON line:', line, parseError);
            }
          }
        }
      } finally {
        reader.releaseLock();
      }
    } catch (error) {
      console.error('Ollama API error:', error);
      throw new Error(
        error instanceof Error 
          ? error.message 
          : 'Failed to connect to AI model. Please check if Ollama is running.'
      );
    }
  }

  async testConnection(): Promise<boolean> {
    try {
      const response = await fetch(`${this.apiEndpoint.replace('/api/chat', '')}/api/tags`, {
        method: 'GET',
      });
      return response.ok;
    } catch (error) {
      console.error('Connection test failed:', error);
      return false;
    }
  }

  async getAvailableModels(): Promise<string[]> {
    try {
      const response = await fetch(`${this.apiEndpoint.replace('/api/chat', '')}/api/tags`, {
        method: 'GET',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.models?.map((model: any) => model.name) || [];
    } catch (error) {
      console.error('Failed to fetch models:', error);
      return [];
    }
  }
}
