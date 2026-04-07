import Masonry, {
  ResponsiveMasonry,
} from "react-responsive-masonry";
import { Photo, PhotoGroup } from "../types/photo";
import {
  Check,
  Trash2,
  FolderPlus,
  Share2,
  Heart,
  X,
  Archive,
} from "lucide-react";
import { useState } from "react";

interface PhotoGridProps {
  photoGroups: PhotoGroup[];
  onPhotoClick: (photo: Photo, index: number) => void;
  selectedPhotos: Set<string>;
  onPhotoSelect: (photoId: string) => void;
  onClearSelection: () => void;
  onDeleteSelected: () => void;
  onMoveToAlbum: () => void;
  onShareSelected: () => void;
  gridSize: "small" | "medium" | "large";
  onFavoriteSelected?: () => void;
  onArchiveSelected?: () => void;
}

export function PhotoGrid({
  photoGroups,
  onPhotoClick,
  selectedPhotos,
  onPhotoSelect,
  onClearSelection,
  onDeleteSelected,
  onMoveToAlbum,
  onShareSelected,
  gridSize,
  onFavoriteSelected,
  onArchiveSelected,
}: PhotoGridProps) {
  const [hoveredPhoto, setHoveredPhoto] = useState<
    string | null
  >(null);

  const togglePhotoSelection = (
    photoId: string,
    e: React.MouseEvent,
  ) => {
    e.stopPropagation();
    onPhotoSelect(photoId);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (
      date.toDateString() === yesterday.toDateString()
    ) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year:
          date.getFullYear() !== today.getFullYear()
            ? "numeric"
            : undefined,
      });
    }
  };

  const getColumnCount = () => {
    switch (gridSize) {
      case "small":
        return { 350: 3, 750: 4, 900: 5, 1200: 7 };
      case "medium":
        return { 350: 2, 750: 3, 900: 4, 1200: 5 };
      case "large":
        return { 350: 1, 750: 2, 900: 3, 1200: 4 };
    }
  };

  return (
    <>
      {/* Selection toolbar */}
      {selectedPhotos.size > 0 && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg z-40 flex items-center gap-4">
          <button
            onClick={onClearSelection}
            className="p-1 hover:bg-blue-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="font-medium">
            {selectedPhotos.size} selected
          </span>
          <div className="flex items-center gap-2 ml-4">
            <button
              onClick={onFavoriteSelected}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              title="Add to favorites"
            >
              <Heart className={`w-5 h-5`} />
            </button>
            <button
              onClick={onShareSelected}
              className="p-2 hover:bg-blue-700 rounded-full transition-colors"
              title="Share"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={onMoveToAlbum}
              className="p-2 hover:bg-blue-700 rounded-full transition-colors"
              title="Add to album"
            >
              <FolderPlus className="w-5 h-5" />
            </button>
            <button
              onClick={onArchiveSelected}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              title="Add to archive"
            >
              <Archive className={`w-5 h-5`} />
            </button>
            <button
              onClick={onDeleteSelected}
              className="p-2 hover:bg-blue-700 rounded-full transition-colors"
              title="Delete"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      <div className="space-y-8">
        {photoGroups.map((group) => (
          <div key={group.date}>
            <h2 className="text-sm mb-4 text-gray-700 dark:text-gray-300 sticky top-0 bg-white dark:bg-gray-950 py-2 z-10">
              {formatDate(group.date)}
            </h2>
            <ResponsiveMasonry
              columnsCountBreakPoints={getColumnCount()}
            >
              <Masonry gutter="8px">
                {group.photos.map((photo, index) => (
                  <div
                    key={photo.id}
                    className="relative cursor-pointer group"
                    onMouseEnter={() =>
                      setHoveredPhoto(photo.id)
                    }
                    onMouseLeave={() => setHoveredPhoto(null)}
                    onClick={() => onPhotoClick(photo, index)}
                  >
                    <img
                      src={photo.url}
                      alt={photo.title}
                      className="w-full rounded-lg transition-all duration-200 hover:brightness-90"
                    />

                    {/* Selection overlay */}
                    <div
                      className={`absolute inset-0 rounded-lg transition-opacity ${
                        selectedPhotos.has(photo.id) ||
                        hoveredPhoto === photo.id
                          ? "opacity-100"
                          : "opacity-0"
                      }`}
                    >
                      <button
                        onClick={(e) =>
                          togglePhotoSelection(photo.id, e)
                        }
                        className={`absolute top-2 left-2 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          selectedPhotos.has(photo.id)
                            ? "bg-blue-600 border-blue-600"
                            : "bg-white/80 border-white hover:bg-white"
                        }`}
                      >
                        {selectedPhotos.has(photo.id) && (
                          <Check className="w-4 h-4 text-white" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </Masonry>
            </ResponsiveMasonry>
          </div>
        ))}
      </div>
    </>
  );
}