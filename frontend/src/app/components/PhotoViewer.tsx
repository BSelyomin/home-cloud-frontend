import {
  X,
  Download,
  Share2,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Info,
  Heart,
  Trash2,
  Edit3,
  Play,
  RotateCcw,
  FolderPlus,
  FileText,
  Archive,
  Lock,
  Image as ImageIcon,
  Printer,
} from "lucide-react";
import { Photo } from "../types/photo";
import { useEffect, useState, useRef } from "react";
import { PhotoDetails } from "./PhotoDetails";

interface PhotoViewerProps {
  photo: Photo;
  onClose: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
  onFavorite?: () => void;
  onDelete?: () => void;
  onShare?: () => void;
  onDownload?: () => void;
  isFavorited?: boolean;
  onEdit?: () => void;
  onArchive?: () => void;
  onMoveToAlbum: () => void;
}

export function PhotoViewer({
  photo,
  onClose,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  onFavorite,
  onDelete,
  onShare,
  onDownload,
  isFavorited = false,
  onEdit,
  onArchive,
  onMoveToAlbum,
}: PhotoViewerProps) {
  const [showInfo, setShowInfo] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && hasNext && onNext) onNext();
      if (e.key === "ArrowLeft" && hasPrevious && onPrevious)
        onPrevious();
      if (e.key === "d" && e.shiftKey && onDownload) {
        e.preventDefault();
        onDownload();
      }
      if (e.key === "r" && e.shiftKey) {
        e.preventDefault();
        console.log("Rotate left");
      }
      if (e.key === "a" && e.shiftKey) {
        e.preventDefault();
        console.log("Archive");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [
    onClose,
    onNext,
    onPrevious,
    hasNext,
    hasPrevious,
    onDownload,
  ]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        moreMenuRef.current &&
        !moreMenuRef.current.contains(e.target as Node)
      ) {
        setShowMoreMenu(false);
      }
    };

    if (showMoreMenu) {
      document.addEventListener(
        "mousedown",
        handleClickOutside,
      );
      return () =>
        document.removeEventListener(
          "mousedown",
          handleClickOutside,
        );
    }
  }, [showMoreMenu]);

  const moreMenuItems = [
    {
      icon: Play,
      label: "Slideshow",
      action: () => console.log("Slideshow"),
    },
    {
      icon: Download,
      label: "Download",
      shortcut: "Shift+D",
      action: () => {
        onDownload?.();
        setShowMoreMenu(false);
      },
    },
    {
      icon: FolderPlus,
      label: "Add to album",
      action: () => {
        onMoveToAlbum?.(); // Trigger the function
        setShowMoreMenu(false); // Close the menu
      },
    },
    {
      icon: Archive,
      label: "Archive",
      shortcut: "Shift+A",
      action: () => {
        onArchive?.();
        setShowMoreMenu(false);
      },
    },
  ];

  return (
    <>
      <div className="fixed inset-0 bg-black z-50 flex flex-col">
        {/* Top bar */}
        <div className="bg-black/90 backdrop-blur-sm h-16 flex items-center justify-between px-4 text-white z-10">
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onFavorite}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              title="Add to favorites"
            >
              <Heart
                className={`w-5 h-5 ${isFavorited ? "fill-red-500 text-red-500" : ""}`}
              />
            </button>
            <button
              onClick={onEdit}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              title="Edit"
            >
              <Edit3 className="w-5 h-5" />
            </button>
            <button
              onClick={onShare}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              title="Share"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowInfo(!showInfo)}
              className={`p-2 hover:bg-white/10 rounded-full transition-colors ${
                showInfo ? "bg-white/20" : ""
              }`}
              title="Info"
            >
              <Info className="w-5 h-5" />
            </button>
            <button
              onClick={onDelete}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              title="Delete"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowMoreMenu(!showMoreMenu)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                title="More options"
              >
                <MoreVertical className="w-5 h-5" />
              </button>

              {/* More menu dropdown */}
              {showMoreMenu && (
                <div
                  ref={moreMenuRef}
                  className="absolute right-0 top-12 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2 min-w-[280px] z-[60]"
                >
                  {moreMenuItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={index}
                        onClick={() => {
                          item.action();
                          setShowMoreMenu(false);
                        }}
                        className="w-full flex items-center justify-between px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-900 dark:text-white"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-5 h-5" />
                          <span>{item.label}</span>
                        </div>
                        {item.shortcut && (
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {item.shortcut}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 flex items-center justify-center p-8 relative">
          {/* Previous button */}
          {hasPrevious && (
            <button
              onClick={onPrevious}
              className="absolute left-4 p-3 bg-black/50 hover:bg-black/70 rounded-full transition-colors text-white z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Photo */}
          <img
            src={photo.url}
            alt={photo.title}
            className="max-w-full max-h-200 object-contain"
          />

          {/* Next button */}
          {hasNext && (
            <button
              onClick={onNext}
              className="absolute right-4 p-3 bg-black/50 hover:bg-black/70 rounded-full transition-colors text-white z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Bottom info bar */}
        <div className="bg-black/90 backdrop-blur-sm h-16 flex items-center px-8 text-white">
          <div>
            <div className="font-medium">{photo.title}</div>
            <div className="text-sm text-gray-400">
              {photo.date.toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Info panel */}
      {showInfo && (
        <PhotoDetails
          photo={photo}
          onClose={() => setShowInfo(false)}
        />
      )}
    </>
  );
}