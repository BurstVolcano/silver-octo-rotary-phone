import { useState, useEffect, useCallback } from 'react';
import { Conversation, Message, Settings } from './types';
import { OllamaService } from './services/ollamaService';
import { generateConversationTitle } from './utils/exportUtils';
import { ChatLayout } from './components/ChatLayout';

const defaultSettings: Settings = {
  model: 'qwen2.5-coder:14b',
  apiEndpoint: 'http://localhost:11434/api/chat',
  temperature: 0.7,
  systemPrompt: 'You are an expert coding assistant. Provide clear, concise code examples with explanations.'
};

function App() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [ollamaService, setOllamaService] = useState<OllamaService | null>(null);

  // Initialize Ollama service
  useEffect(() => {
    setOllamaService(new OllamaService(settings.apiEndpoint));
  }, [settings.apiEndpoint]);

  const createNewConversation = useCallback(() => {
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
  }, []);

  const selectConversation = useCallback((id: string) => {
    setCurrentConversationId(id);
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setConversations(prev => prev.filter(c => c.id !== id));
    if (currentConversationId === id) {
      setCurrentConversationId(null);
    }
  }, [currentConversationId]);

  const addMessage = useCallback(async (message: Omit<Message, "id" | "timestamp">) => {
    if (!ollamaService || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: message.content,
      role: message.role,
      timestamp: new Date(),
    };

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: '',
      role: 'assistant',
      timestamp: new Date(),
      isStreaming: true,
    };

    // Update current conversation or create new one
    let conversationId = currentConversationId;
    if (!conversationId) {
      const newConversation: Conversation = {
        id: Date.now().toString(),
        title: generateConversationTitle(message.content),
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setConversations(prev => [newConversation, ...prev]);
      conversationId = newConversation.id;
      setCurrentConversationId(conversationId);
    }

    // Add user message
    setConversations(prev => prev.map(conv => 
      conv.id === conversationId 
        ? { ...conv, messages: [...conv.messages, userMessage], updatedAt: new Date() }
        : conv
    ));

    setIsLoading(true);

    try {
      const conversationMessages = conversations.find(c => c.id === conversationId)?.messages || [];
      const ollamaMessages = [
        ...conversationMessages.map(msg => ({ role: msg.role, content: msg.content })),
        { role: 'user' as const, content: message.content }
      ];

      let fullResponse = '';
      for await (const chunk of ollamaService.streamChat(
        settings.model,
        ollamaMessages,
        settings.temperature,
        settings.systemPrompt
      )) {
        fullResponse += chunk;
        
        // Update the streaming message
        setConversations(prev => prev.map(conv => 
          conv.id === conversationId 
            ? { 
                ...conv, 
                messages: conv.messages.map(msg => 
                  msg.id === assistantMessage.id 
                    ? { ...msg, content: fullResponse }
                    : msg
                )
              }
            : conv
        ));
      }

      // Final update with complete response
      const finalAssistantMessage = { ...assistantMessage, content: fullResponse, isStreaming: false };
      setConversations(prev => prev.map(conv => 
        conv.id === conversationId 
          ? { ...conv, messages: [...conv.messages, userMessage, finalAssistantMessage], updatedAt: new Date() }
          : conv
      ));

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = { ...assistantMessage, content: `Error: ${error instanceof Error ? error.message : 'Failed to get response'}`, isStreaming: false };
      setConversations(prev => prev.map(conv => 
        conv.id === conversationId 
          ? { ...conv, messages: [...conv.messages, userMessage, errorMessage], updatedAt: new Date() }
          : conv
      ));
    } finally {
      setIsLoading(false);
    }
  }, [ollamaService, isLoading, currentConversationId, conversations, settings]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20">
      <ChatLayout
        conversations={conversations}
        activeConversationId={currentConversationId}
        onSelectConversation={selectConversation}
        onNewChat={createNewConversation}
        onDeleteConversation={deleteConversation}
        onSendMessage={addMessage}
        settings={settings}
        onUpdateSettings={setSettings}
      />
    </div>
  );
}

export default App;
