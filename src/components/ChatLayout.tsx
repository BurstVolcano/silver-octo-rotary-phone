import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { ChatArea } from "./ChatArea";
import { Settings } from "./Settings";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Settings {
  model: string;
  apiEndpoint: string;
  temperature: number;
  systemPrompt: string;
}

interface ChatLayoutProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onDeleteConversation: (id: string) => void;
  onSendMessage: (message: Omit<Message, "id" | "timestamp">) => void;
  settings: Settings;
  onUpdateSettings: (settings: Settings) => void;
}

export const ChatLayout = ({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  onSendMessage,
  settings,
  onUpdateSettings
}: ChatLayoutProps) => {
  const [showSettings, setShowSettings] = useState(false);

  const activeConversation = conversations.find(c => c.id === activeConversationId);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={onSelectConversation}
        onNewChat={onNewChat}
        onDeleteConversation={onDeleteConversation}
        onOpenSettings={() => setShowSettings(true)}
      />
      
      <ChatArea
        conversation={activeConversation}
        onSendMessage={onSendMessage}
        onNewChat={onNewChat}
      />

      {showSettings && (
        <Settings 
          settings={settings}
          onUpdateSettings={onUpdateSettings}
          onClose={() => setShowSettings(false)} 
        />
      )}
    </div>
  );
};
