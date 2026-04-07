import {
  Image,
  Heart,
  Users,
  Trash2,
  Folder,
  Archive,
  ChevronDown,
  ChevronRight,
  Plus,
} from "lucide-react";
import { useState } from "react";
import { StorageBar } from "./StorageBar";
import { Album } from "../types/album";
import { FolderPlus, MoreVertical } from "lucide-react";

interface SidebarProps {
  activeView: string;
  selectedAlbumId?: string;
  onViewChange: (view: string) => void;
  onSettingsClick: () => void;
  onHelpClick: () => void;
  albums?: Album[];
  onAlbumClick?: (album: Album) => void;
  onNewAlbumClick?: () => void;
}

export function Sidebar({
  activeView,
  selectedAlbumId,
  onViewChange,
  onSettingsClick,
  onHelpClick,
  albums = [],
  onAlbumClick,
  onNewAlbumClick,
}: SidebarProps) {
  const [isCollectionsExpanded, setIsCollectionsExpanded] =
    useState(true);

  const mainItems = [
    { id: "photos", icon: Image, label: "Photos" },
    { id: "favorites", icon: Heart, label: "Favorites" },
    { id: "sharing", icon: Users, label: "Sharing" },
  ];

  const collectionItems = [
    { id: "albums", icon: Folder, label: "Albums" },
    { id: "archive", icon: Archive, label: "Archive" },
    { id: "trash", icon: Trash2, label: "Trash" },
  ];

  return (
    <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col h-screen">
      {/* Logo/Header */}
      <div className="p-4">
        <button
          onClick={() => onViewChange("photos")}
          className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <Image className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl dark:text-white">
            Photos
          </span>
        </button>
      </div>

      {/* Main navigation */}
      <nav className="flex-1 px-2 overflow-y-auto no-scrollbar">
        {mainItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-full transition-colors ${
                activeView === item.id && !selectedAlbumId
                  ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* Collections section */}
        <div className="mt-6">
          <button
            onClick={() =>
              setIsCollectionsExpanded(!isCollectionsExpanded)
            }
            className="w-full flex items-center justify-between px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <span className="text-sm font-medium">
              Collections
            </span>
            {isCollectionsExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>

          {isCollectionsExpanded && (
            <div className="mt-1 space-y-1">
              {collectionItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-full transition-colors ${
                      activeView === item.id && !selectedAlbumId
                        ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {/* Existing albums */}
              <div className="py-2 space-y-1">
                {albums.map((album) => (
                  <div
                    key={album.id}
                    onClick={() => onAlbumClick?.(album)}
                    // Changed px-8 to pl-8 pr-2, and added justify-between
                    className={`group cursor-pointer w-full flex items-center justify-between pl-8 pr-4 py-2 rounded-full transition-colors ${
                      selectedAlbumId === album.id
                        ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    {/* Left side: Folder icon and Name */}
                    <div className="flex items-center gap-3 min-w-0">
                      <Folder className="w-4 h-4 shrink-0" />
                      <span className="truncate text-sm font-semibold">
                        {album.name}
                      </span>
                    </div>

                    {/* Right side: More options */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Your edit logic here
                      }}
                      // shrink-0 prevents it from squishing when names get long
                      className="p-2 shrink-0 hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-all opacity-0 group-hover:opacity-100"
                      title="More options"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Create new album button */}
              <button
                onClick={onNewAlbumClick}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>New album</span>
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Storage bar at bottom */}
      <StorageBar
        usedGB={2.4}
        totalGB={15}
        onSettingsClick={onSettingsClick}
        onHelpClick={onHelpClick}
      />
    </div>
  );
}