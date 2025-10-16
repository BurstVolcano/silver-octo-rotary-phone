import { Button } from "./ui/button";

interface QuickPromptsProps {
  onSelectPrompt: (prompt: string) => void;
}

const prompts = [
  "Explain this code",
  "Write a function to...",
  "Debug this issue",
  "Optimize this code",
  "Create a React component",
  "Help with TypeScript",
];

export const QuickPrompts = ({ onSelectPrompt }: QuickPromptsProps) => {
  return (
    <div className="mb-6">
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            onClick={() => onSelectPrompt(prompt)}
            className="glass-hover animate-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {prompt}
          </Button>
        ))}
      </div>
    </div>
  );
};
