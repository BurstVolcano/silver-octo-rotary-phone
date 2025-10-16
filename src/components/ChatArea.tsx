import { useState } from "react";
import { MessageSquare } from "lucide-react";
import { Conversation, Message } from "./ChatLayout";
import { ChatInput } from "./ChatInput";
import { MessageBubble } from "./MessageBubble";
import { QuickPrompts } from "./QuickPrompts";

interface ChatAreaProps {
  conversation: Conversation | undefined;
  onSendMessage: (message: Omit<Message, "id" | "timestamp">) => void;
  onNewChat: () => void;
}

export const ChatArea = ({ conversation, onSendMessage, onNewChat }: ChatAreaProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (content: string) => {
    if (!conversation) {
      onNewChat();
    }

    // Add user message
    onSendMessage({ role: "user", content });
    setIsLoading(true);

    try {
      // Call localhost API
      const response = await fetch("http://localhost:11434/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "qwen2.5-coder:14b",
          messages: [
            ...(conversation?.messages || []).map(m => ({
              role: m.role,
              content: m.content,
            })),
            { role: "user", content },
          ],
          stream: false,
        }),
      });

      if (!response.ok) throw new Error("Failed to get response");

      const data = await response.json();
      onSendMessage({ role: "assistant", content: data.message?.content || "No response" });
    } catch (error) {
      console.error("Error:", error);
      onSendMessage({
        role: "assistant",
        content: "Sorry, I couldn't connect to the AI service. Make sure Ollama is running on localhost:11434.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <header className="h-14 border-b border-white/10 glass flex items-center px-6">
        <h1 className="text-sm font-medium text-foreground/80">
          {conversation?.title || "AI Assistant"}
        </h1>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6">
        {!conversation || conversation.messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full animate-in">
            <div className="w-16 h-16 rounded-full glass border border-white/20 flex items-center justify-center mb-4">
              <MessageSquare className="h-7 w-7 stroke-[1.5] text-muted-foreground" />
            </div>
            <h2 className="text-xl font-medium mb-2">Start a conversation</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Ask me anything or use a quick prompt below
            </p>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-4">
            {conversation.messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground animate-in">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-current animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-2 h-2 rounded-full bg-current animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-2 h-2 rounded-full bg-current animate-bounce"></span>
                </div>
                Thinking...
              </div>
            )}
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-white/10 glass p-6">
        <div className="max-w-3xl mx-auto">
          {(!conversation || conversation.messages.length === 0) && (
            <QuickPrompts onSelectPrompt={handleSendMessage} />
          )}
          <ChatInput onSend={handleSendMessage} disabled={isLoading} />
        </div>
      </div>
    </div>
  );
};