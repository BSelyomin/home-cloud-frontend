import { X, Moon, Sun, User, Bell, Lock, Database, LogOut } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface UserSettingsProps {
  onClose: () => void;
  onSignOut?: () => void;
  onOpenFullSettings?: () => void;
}

export function UserSettings({ onClose, onSignOut, onOpenFullSettings }: UserSettingsProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl dark:text-white">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5 dark:text-gray-300" />
          </button>
        </div>

        {/* Profile Section */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl">
              U
            </div>
            <div>
              <div className="font-medium dark:text-white">User Account</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">user@example.com</div>
            </div>
          </div>
        </div>

        {/* Settings Options */}
        <div className="p-6 space-y-4">
          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isDark ? (
                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              )}
              <span className="dark:text-white">Dark mode</span>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                isDark ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  isDark ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Account Settings */}
          <button
            onClick={onOpenFullSettings}
            className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-left"
          >
            <User className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <span className="dark:text-white">Account settings</span>
          </button>

          {/* Notifications */}
          <button
            onClick={onOpenFullSettings}
            className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-left"
          >
            <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <span className="dark:text-white">Notifications</span>
          </button>

          {/* Privacy */}
          <button
            onClick={onOpenFullSettings}
            className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-left"
          >
            <Lock className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <span className="dark:text-white">Privacy & security</span>
          </button>

          {/* Storage */}
          <button
            onClick={onOpenFullSettings}
            className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-left"
          >
            <Database className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <div className="flex-1">
              <div className="dark:text-white">Storage</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">2.4 GB of 15 GB used</div>
            </div>
          </button>

          {/* Sign Out */}
          <button
            onClick={onSignOut}
            className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-left text-red-600 dark:text-red-400"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </div>
  );
}
