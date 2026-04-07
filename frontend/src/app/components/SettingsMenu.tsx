import {
  X,
  Upload,
  Download,
  Shield,
  Bell,
  Palette,
  HardDrive,
  Smartphone,
  Cloud,
  Lock,
  Globe,
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface SettingsMenuProps {
  onClose: () => void;
}

export function SettingsMenu({ onClose }: SettingsMenuProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex">
        {/* Sidebar */}
        <div className="w-64 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 p-4">
          <div className="mb-6">
            <h2 className="text-xl dark:text-white">Settings</h2>
          </div>
          <nav className="space-y-1">
            {[
              { icon: Upload, label: 'Backup & sync', active: true },
              { icon: Download, label: 'Download settings' },
              { icon: Palette, label: 'Appearance' },
              { icon: Bell, label: 'Notifications' },
              { icon: Shield, label: 'Privacy & security' },
              { icon: HardDrive, label: 'Storage' },
              { icon: Smartphone, label: 'Connected devices' },
              { icon: Cloud, label: 'Cloud storage' },
              { icon: Globe, label: 'Language & region' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                    item.active
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg dark:text-white">Backup & sync</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
            >
              <X className="w-5 h-5 dark:text-gray-300" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Backup status */}
            <div>
              <h4 className="font-medium mb-3 dark:text-white">Backup status</h4>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Cloud className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <div>
                    <div className="font-medium text-green-900 dark:text-green-100">
                      Backup is up to date
                    </div>
                    <div className="text-sm text-green-700 dark:text-green-300">
                      All photos and videos backed up
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Upload size */}
            <div>
              <h4 className="font-medium mb-3 dark:text-white">Upload size</h4>
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="uploadSize"
                    defaultChecked
                    className="mt-1"
                  />
                  <div>
                    <div className="font-medium dark:text-white">Original quality</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Photos and videos will be stored at their original resolution
                    </div>
                  </div>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="radio" name="uploadSize" className="mt-1" />
                  <div>
                    <div className="font-medium dark:text-white">Storage saver</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Photos and videos will be compressed to save storage space
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Auto backup */}
            <div>
              <h4 className="font-medium mb-3 dark:text-white">Automatic backup</h4>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <div className="font-medium dark:text-white">Back up new photos</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Automatically backup photos from this device
                  </div>
                </div>
                <button className="relative w-12 h-6 rounded-full bg-blue-600">
                  <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full" />
                </button>
              </div>
            </div>

            {/* Dark mode */}
            <div>
              <h4 className="font-medium mb-3 dark:text-white">Appearance</h4>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center gap-3">
                  <Palette className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <div>
                    <div className="font-medium dark:text-white">Dark mode</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Use dark theme
                    </div>
                  </div>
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
            </div>

            {/* Privacy */}
            <div>
              <h4 className="font-medium mb-3 dark:text-white">Privacy</h4>
              <div className="space-y-2">
                <button className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="dark:text-white">Locked Folder settings</span>
                  </div>
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="dark:text-white">Privacy checkup</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
