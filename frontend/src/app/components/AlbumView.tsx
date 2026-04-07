import {
  ArrowLeft,
  MoreVertical,
  Share2,
  Plus,
} from "lucide-react";
import { Album } from "../types/album";
import { Photo } from "../types/photo";
import Masonry, {
  ResponsiveMasonry,
} from "react-responsive-masonry";

interface AlbumViewProps {
  album: Album;
  photos: Photo[];
  onBack: () => void;
  onPhotoClick: (photo: Photo, index: number) => void;
}

export function AlbumView({
  album,
  photos,
  onBack,
  onPhotoClick,
}: AlbumViewProps) {
  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to albums</span>
        </button>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl mb-2 dark:text-white truncate w-4xl">
              {album.name}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {photos.length}{" "}
              {photos.length === 1 ? "photo" : "photos"}
            </p>
          </div>

          <div className="flex gap-2">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              <Plus className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              <Share2 className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Photos grid */}
      {photos.length > 0 ? (
        <ResponsiveMasonry
          columnsCountBreakPoints={{
            350: 2,
            750: 3,
            900: 4,
            1200: 5,
          }}
        >
          <Masonry gutter="8px">
            {photos.map((photo, index) => (
              <div
                key={photo.id}
                className="relative cursor-pointer group"
                onClick={() => onPhotoClick(photo, index)}
              >
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full rounded-lg transition-all duration-200 hover:brightness-90"
                />
              </div>
            ))}
          </Masonry>
        </ResponsiveMasonry>
      ) : (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl mb-2 dark:text-white">
            No photos in this album
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Add photos to this album to see them here
          </p>
        </div>
      )}
    </div>
  );
}