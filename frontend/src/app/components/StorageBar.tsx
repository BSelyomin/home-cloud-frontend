import { HardDrive, Settings, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface StorageBarProps {
  usedGB: number;
  totalGB: number;
  onSettingsClick: () => void;
  onHelpClick: () => void;
}

export function StorageBar({ usedGB, totalGB, onSettingsClick, onHelpClick }: StorageBarProps) {
  const percentage = (usedGB / totalGB) * 100;

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-3">
      {/* Storage info */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
            <HardDrive className="w-4 h-4" />
            <span>Storage</span>
          </div>
          <span className="text-gray-600 dark:text-gray-400">
            {usedGB.toFixed(1)} GB of {totalGB} GB used
          </span>
        </div>
        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          onClick={onSettingsClick}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-700 dark:text-gray-300"
        >
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
        <button
          onClick={onHelpClick}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-700 dark:text-gray-300"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Help</span>
        </button>
      </div>
    </div>
  );
}
