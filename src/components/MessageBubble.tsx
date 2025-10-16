import { User, Bot } from "lucide-react";
import { Message } from "./ChatLayout";
import { CodeBlock } from "./CodeBlock";

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === "user";

  // Simple markdown parsing for code blocks
  const renderContent = (content: string) => {
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    const parts: JSX.Element[] = [];
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      // Add text before code block
      if (match.index > lastIndex) {
        const text = content.slice(lastIndex, match.index);
        parts.push(<p key={lastIndex} className="whitespace-pre-wrap">{text}</p>);
      }

      // Add code block
      const language = match[1] || "text";
      const code = match[2].trim();
      parts.push(<CodeBlock key={match.index} language={language} code={code} />);

      lastIndex = match.index + match[0].length;
    }

    // Add remaining text
    if (lastIndex < content.length) {
      const text = content.slice(lastIndex);
      parts.push(<p key={lastIndex} className="whitespace-pre-wrap">{text}</p>);
    }

    return parts.length > 0 ? parts : <p className="whitespace-pre-wrap">{content}</p>;
  };

  return (
    <div className={`flex gap-3 animate-in ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full glass border border-white/20 flex items-center justify-center flex-shrink-0">
          <Bot className="h-4 w-4 stroke-[1.5] text-primary" />
        </div>
      )}

      <div
        className={`max-w-[70%] rounded-2xl p-4 ${
          isUser
            ? "bg-white/10 border border-white/20 glass"
            : "bg-white/5 border border-white/15 glass"
        }`}
      >
        <div className="text-sm leading-relaxed space-y-3">{renderContent(message.content)}</div>
        <div className="text-[10px] text-muted-foreground mt-2">
          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full glass border border-white/20 flex items-center justify-center flex-shrink-0">
          <User className="h-4 w-4 stroke-[1.5] text-foreground" />
        </div>
      )}
    </div>
  );
};