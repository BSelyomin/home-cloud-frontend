import { useState } from "react";
import {
  X,
  User,
  Bell,
  Lock,
  Database,
  Palette,
  HardDrive,
  Smartphone,
} from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

interface SettingsPageProps {
  onClose: () => void;
}

type SettingsTab =
  | "general"
  | "account"
  | "notifications"
  | "privacy"
  | "storage"
  | "appearance"
  | "backup";

export function SettingsPage({ onClose }: SettingsPageProps) {
  const [activeTab, setActiveTab] =
    useState<SettingsTab>("general");
  const {
    isDark,
    toggleTheme,
    accentColor,
    setAccentColor,
    gridStyle,
    setGridStyle,
  } = useTheme();
  const [autoBackup, setAutoBackup] = useState(true);

  const tabs = [
    { id: "general" as const, name: "General", icon: User },
    { id: "account" as const, name: "Account", icon: User },
    {
      id: "notifications" as const,
      name: "Notifications",
      icon: Bell,
    },
    {
      id: "privacy" as const,
      name: "Privacy & Security",
      icon: Lock,
    },
    { id: "storage" as const, name: "Storage", icon: Database },
    {
      id: "appearance" as const,
      name: "Appearance",
      icon: Palette,
    },
    {
      id: "backup" as const,
      name: "Backup & Sync",
      icon: HardDrive,
    },
  ];

  const accentColors = [
    { name: "Blue", value: "#3b82f6" },
    { name: "Purple", value: "#a855f7" },
    { name: "Pink", value: "#ec4899" },
    { name: "Red", value: "#ef4444" },
    { name: "Orange", value: "#f97316" },
    { name: "Green", value: "#10b981" },
    { name: "Teal", value: "#14b8a6" },
    { name: "Indigo", value: "#6366f1" },
  ];

  return (
    <div className="fixed inset-0 bg-white dark:bg-gray-950 z-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold dark:text-white">
              Settings
            </h1>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <X className="w-5 h-5 dark:text-gray-300" />
            </button>
          </div>
        </div>
        <nav className="p-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mb-1 ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{tab.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto p-8">
          {activeTab === "general" && (
            <div>
              <h2 className="text-2xl font-semibold dark:text-white mb-6">
                General Settings
              </h2>
              <div className="space-y-6">
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
                  <h3 className="font-medium dark:text-white mb-4">
                    Language & Region
                  </h3>
                  <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                    <option>English (US)</option>
                    <option>English (UK)</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
                  <h3 className="font-medium dark:text-white mb-4">
                    Date Format
                  </h3>
                  <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                    <option>MM/DD/YYYY</option>
                    <option>DD/MM/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === "account" && (
            <div>
              <h2 className="text-2xl font-semibold dark:text-white mb-6">
                Account Settings
              </h2>
              <div className="space-y-6">
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl">
                      U
                    </div>
                    <div>
                      <h3 className="font-medium dark:text-white">
                        User Account
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        user@example.com
                      </p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                    Log Out
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div>
              <h2 className="text-2xl font-semibold dark:text-white mb-6">
                Notifications
              </h2>
              <div className="space-y-4">
                {[
                  {
                    label: "Email notifications",
                    desc: "Receive updates via email",
                  },
                  {
                    label: "Push notifications",
                    desc: "Get notified on your devices",
                  },
                  {
                    label: "Shared album updates",
                    desc: "When someone adds photos to shared albums",
                  },
                  {
                    label: "Storage alerts",
                    desc: "When storage is running low",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg"
                  >
                    <div>
                      <div className="font-medium dark:text-white">
                        {item.label}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {item.desc}
                      </div>
                    </div>
                    <button className="relative w-12 h-6 bg-blue-600 rounded-full">
                      <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "privacy" && (
            <div>
              <h2 className="text-2xl font-semibold dark:text-white mb-6">
                Privacy & Security
              </h2>
              <div className="space-y-4">
                {[
                  {
                    label: "Face grouping",
                    desc: "Automatically group similar faces",
                  },
                  {
                    label: "Location data",
                    desc: "Save location information with photos",
                  },
                  {
                    label: "Activity log",
                    desc: "Keep track of your activity",
                  },
                  {
                    label: "Two-factor authentication",
                    desc: "Add an extra layer of security",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg"
                  >
                    <div>
                      <div className="font-medium dark:text-white">
                        {item.label}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {item.desc}
                      </div>
                    </div>
                    <button className="relative w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full">
                      <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "storage" && (
            <div>
              <h2 className="text-2xl font-semibold dark:text-white mb-6">
                Storage
              </h2>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium dark:text-white">
                    Storage Usage
                  </h3>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    2.4 GB of 15 GB used
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4">
                  <div
                    className="bg-blue-600 h-3 rounded-full"
                    style={{ width: "16%" }}
                  />
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Photos
                    </span>
                    <span className="dark:text-white">
                      1.8 GB
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Videos
                    </span>
                    <span className="dark:text-white">
                      0.5 GB
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Other
                    </span>
                    <span className="dark:text-white">
                      0.1 GB
                    </span>
                  </div>
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                Upgrade storage
              </button>
            </div>
          )}

          {activeTab === "appearance" && (
            <div>
              <h2 className="text-2xl font-semibold dark:text-white mb-6">
                Appearance
              </h2>
              <div className="space-y-6">
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
                  <h3 className="font-medium dark:text-white mb-4">
                    Theme
                  </h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="dark:text-gray-300">
                      Dark mode
                    </span>
                    <button
                      onClick={toggleTheme}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        isDark ? "bg-blue-600" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          isDark
                            ? "translate-x-6"
                            : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
                  <h3 className="font-medium dark:text-white mb-4">
                    Accent Color
                  </h3>
                  <div className="grid grid-cols-4 gap-3">
                    {accentColors.map((color) => (
                      <button
                        key={color.value}
                        onClick={() =>
                          setAccentColor(color.value)
                        }
                        className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-colors ${
                          accentColor === color.value
                            ? "bg-gray-200 dark:bg-gray-800"
                            : "hover:bg-gray-200 dark:hover:bg-gray-800"
                        }`}
                      >
                        <div
                          className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-700 shadow-md"
                          style={{
                            backgroundColor: color.value,
                          }}
                        />
                        <span className="text-xs dark:text-gray-300">
                          {color.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
                  <h3 className="font-medium dark:text-white mb-4">
                    Grid Style
                  </h3>
                  <select
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    value={gridStyle}
                    onChange={(e) =>
                      setGridStyle(
                        e.target.value as
                          | "small"
                          | "medium"
                          | "large",
                      )
                    }
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === "backup" && (
            <div>
              <h2 className="text-2xl font-semibold dark:text-white mb-6">
                Backup & Sync
              </h2>
              <div className="space-y-6">
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Smartphone className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                      <div>
                        <h3 className="font-medium dark:text-white">
                          Automatic backup
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Automatically backup photos from your
                          devices
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setAutoBackup(!autoBackup)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        autoBackup
                          ? "bg-blue-600"
                          : "bg-gray-300 dark:bg-gray-600"
                      }`}
                    >
                      <div
                        className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          autoBackup
                            ? "translate-x-6"
                            : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </div>
                {autoBackup && (
                  <>
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
                      <h3 className="font-medium dark:text-white mb-4">
                        Upload size
                      </h3>
                      <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                        <option>Original quality</option>
                        <option>
                          High quality (free unlimited)
                        </option>
                        <option>Express (faster backup)</option>
                      </select>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
                      <h3 className="font-medium dark:text-white mb-4">
                        Backup settings
                      </h3>
                      <div className="space-y-3">
                        {[
                          "Only backup when charging",
                          "Only backup on Wi-Fi",
                          "Backup videos",
                          "Backup screenshots",
                        ].map((setting) => (
                          <div
                            key={setting}
                            className="flex items-center gap-3"
                          >
                            <input
                              type="checkbox"
                              defaultChecked
                              className="w-4 h-4 text-blue-600 rounded"
                            />
                            <span className="text-sm dark:text-gray-300">
                              {setting}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}