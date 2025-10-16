import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "./ui/button";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="glass rounded-2xl border border-white/20 overflow-hidden">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder="Ask me anything..."
          disabled={disabled}
          rows={1}
          className="w-full px-5 py-4 bg-transparent resize-none focus:outline-none placeholder:text-muted-foreground text-sm"
          style={{
            minHeight: "56px",
            maxHeight: "200px",
          }}
        />
      </div>
      <Button
        type="submit"
        disabled={!input.trim() || disabled}
        className="absolute right-2 bottom-2 h-10 w-10 rounded-full bg-primary hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground animate-scale"
        size="icon"
      >
        <Send className="h-4 w-4 stroke-[1.5]" />
      </Button>
    </form>
  );
};