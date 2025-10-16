import { X } from "lucide-react";
import { Button } from "./ui/button";
import { Settings as SettingsType } from "./ChatLayout";

interface SettingsProps {
  settings: SettingsType;
  onUpdateSettings: (settings: SettingsType) => void;
  onClose: () => void;
}

export const Settings = ({ settings, onUpdateSettings, onClose }: SettingsProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass rounded-2xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Settings</h2>
          <Button onClick={onClose} variant="ghost" size="icon">
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Model</label>
            <input
              type="text"
              value={settings.model}
              onChange={(e) => onUpdateSettings({ ...settings, model: e.target.value })}
              className="w-full px-3 py-2 glass rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">API Endpoint</label>
            <input
              type="text"
              value={settings.apiEndpoint}
              onChange={(e) => onUpdateSettings({ ...settings, apiEndpoint: e.target.value })}
              className="w-full px-3 py-2 glass rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Temperature: {settings.temperature}</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={settings.temperature}
              onChange={(e) => onUpdateSettings({ ...settings, temperature: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">System Prompt</label>
            <textarea
              value={settings.systemPrompt}
              onChange={(e) => onUpdateSettings({ ...settings, systemPrompt: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 glass rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
