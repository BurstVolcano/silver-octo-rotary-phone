import { Conversation } from '../types';

export const exportConversationAsMarkdown = (conversation: Conversation): string => {
  const header = `# ${conversation.title}\n\n`;
  const metadata = `**Created:** ${conversation.createdAt.toLocaleString()}\n**Updated:** ${conversation.updatedAt.toLocaleString()}\n\n---\n\n`;
  
  const messages = conversation.messages.map(message => {
    const timestamp = message.timestamp.toLocaleString();
    const role = message.role === 'user' ? '**User**' : '**AI Assistant**';
    return `${role} (${timestamp})\n\n${message.content}\n\n---\n`;
  }).join('\n');
  
  return header + metadata + messages;
};

export const downloadMarkdown = (content: string, filename: string) => {
  const blob = new Blob([content], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
};

export const generateConversationTitle = (firstMessage: string): string => {
  // Extract first meaningful words from the message
  const words = firstMessage.trim().split(/\s+/).slice(0, 6);
  const title = words.join(' ');
  
  // Truncate if too long
  return title.length > 50 ? title.substring(0, 47) + '...' : title;
};
