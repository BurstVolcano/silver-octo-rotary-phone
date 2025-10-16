import React from 'react';
import { Settings } from '../types';

interface SettingsPanelProps {
  settings: Settings;
  onUpdateSettings: (settings: Settings) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onUpdateSettings }) => {
  const handleChange = (field: keyof Settings, value: string | number) => {
    onUpdateSettings({
      ...settings,
      [field]: value,
    });
  };

  return (
    <div className="space-y-4 p-3 glass rounded-lg">
      {/* Model Name */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Model Name
        </label>
        <input
          type="text"
          value={settings.model}
          onChange={(e) => handleChange('model', e.target.value)}
          className="w-full px-3 py-2 glass rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          placeholder="qwen2.5-coder:14b"
        />
      </div>

      {/* API Endpoint */}
      <div>
        <label className="block text-sm font-medium mb-2">
          API Endpoint
        </label>
        <input
          type="text"
          value={settings.apiEndpoint}
          onChange={(e) => handleChange('apiEndpoint', e.target.value)}
          className="w-full px-3 py-2 glass rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          placeholder="http://localhost:11434/api/chat"
        />
      </div>

      {/* Temperature */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Temperature: {settings.temperature}
        </label>
        <input
          type="range"
          min="0"
          max="2"
          step="0.1"
          value={settings.temperature}
          onChange={(e) => handleChange('temperature', parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>Focused</span>
          <span>Creative</span>
        </div>
      </div>

      {/* System Prompt */}
      <div>
        <label className="block text-sm font-medium mb-2">
          System Prompt
        </label>
        <textarea
          value={settings.systemPrompt}
          onChange={(e) => handleChange('systemPrompt', e.target.value)}
          rows={4}
          className="w-full px-3 py-2 glass rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none"
          placeholder="You are an expert coding assistant..."
        />
      </div>
    </div>
  );
};

export default SettingsPanel;
