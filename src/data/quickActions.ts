import { QuickAction } from '../types';

export const quickActions: QuickAction[] = [
  {
    id: 'explain-code',
    label: 'Explain this code',
    prompt: 'Please explain this code step by step:',
    icon: '💡'
  },
  {
    id: 'debug-code',
    label: 'Debug this',
    prompt: 'Help me debug this code and identify any issues:',
    icon: '🐛'
  },
  {
    id: 'optimize-performance',
    label: 'Optimize performance',
    prompt: 'How can I optimize the performance of this code?',
    icon: '⚡'
  },
  {
    id: 'add-comments',
    label: 'Add comments',
    prompt: 'Please add detailed comments to this code:',
    icon: '📝'
  },
  {
    id: 'convert-python',
    label: 'Convert to Python',
    prompt: 'Convert this code to Python:',
    icon: '🐍'
  },
  {
    id: 'convert-javascript',
    label: 'Convert to JavaScript',
    prompt: 'Convert this code to JavaScript:',
    icon: '🟨'
  },
  {
    id: 'convert-typescript',
    label: 'Convert to TypeScript',
    prompt: 'Convert this code to TypeScript:',
    icon: '🔷'
  },
  {
    id: 'write-tests',
    label: 'Write tests',
    prompt: 'Write comprehensive unit tests for this code:',
    icon: '🧪'
  },
  {
    id: 'refactor-code',
    label: 'Refactor code',
    prompt: 'Help me refactor this code to make it cleaner and more maintainable:',
    icon: '🔧'
  },
  {
    id: 'security-review',
    label: 'Security review',
    prompt: 'Review this code for security vulnerabilities and suggest improvements:',
    icon: '🔒'
  }
];
