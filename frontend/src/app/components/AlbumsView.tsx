import { Album } from "../types/album";
import { FolderPlus, MoreVertical } from "lucide-react";

interface AlbumsViewProps {
  albums: Album[];
  onAlbumClick?: (album: Album) => void;
}

export function AlbumsView({
  albums,
  onAlbumClick,
}: AlbumsViewProps) {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl mb-2 dark:text-white">
          Albums
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          {albums.length}{" "}
          {albums.length === 1 ? "album" : "albums"}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {albums.map((album) => (
          <div
            key={album.id}
            onClick={() => onAlbumClick && onAlbumClick(album)}
            className="group cursor-pointer"
          >
            <div className="relative aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden mb-2">
              {album.coverPhotoUrl ? (
                <img
                  src={album.coverPhotoUrl}
                  alt={album.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <FolderPlus className="w-12 h-12 text-gray-400 dark:text-gray-600" />
                </div>
              )}
              <button className="absolute top-2 right-2 p-2 bg-white/90 dark:bg-gray-800/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
            {/* The wrapper needs w-full to ensure it spans the card */}
            <div className="flex items-start justify-between w-full">
              {/* min-w-0 and flex-1 are the magic classes that fix flexbox truncation */}
              <div className="min-w-0 flex-1 pr-2">
                <h3 className="font-medium dark:text-white truncate">
                  {album.name}
                </h3>
                {/* Optional: Add truncate here too just in case the photo count text gets weird */}
                <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                  {album.photoIds.length}{" "}
                  {album.photoIds.length === 1
                    ? "photo"
                    : "photos"}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {albums.length === 0 && (
        <div className="text-center py-16">
          <FolderPlus className="w-16 h-16 mx-auto mb-4 text-gray-400 dark:text-gray-600" />
          <h2 className="text-2xl mb-2 dark:text-white">
            No albums yet
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Select photos and add them to an album to get
            started
          </p>
        </div>
      )}
    </div>
  );
}