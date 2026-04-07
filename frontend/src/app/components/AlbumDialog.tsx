import { X, Plus, FolderPlus } from "lucide-react";
import { Album } from "../types/album";
import { useState } from "react";

interface AlbumDialogProps {
  onClose: () => void;
  albums: Album[];
  selectedPhotoIds: string[];
  onAddToAlbum: (albumId: string) => void;
  onCreateAlbum: (name: string) => void;
}

export function AlbumDialog({
  onClose,
  albums,
  selectedPhotoIds,
  onAddToAlbum,
  onCreateAlbum,
}: AlbumDialogProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [newAlbumName, setNewAlbumName] = useState("");

  const isOverLimit = newAlbumName.length > 32;

  const handleCreateAlbum = () => {
    if (newAlbumName.trim() && !isOverLimit) {
      onCreateAlbum(newAlbumName.trim());
      setNewAlbumName("");
      setIsCreating(false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full max-h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl dark:text-white">
            Add to album ({selectedPhotoIds.length})
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5 dark:text-gray-300" />
          </button>
        </div>

        {/* Create New Album */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          {isCreating ? (
            <div className="space-y-3">
              <div>
                <input
                  type="text"
                  value={newAlbumName}
                  onChange={(e) =>
                    setNewAlbumName(e.target.value)
                  }
                  placeholder="Album name"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 dark:bg-gray-700 dark:text-white  ${
                    isOverLimit
                      ? "border-red-500 focus:ring-red-500 dark:border-red-500"
                      : "border-gray-300 focus:ring-blue-500 dark:border-gray-600"
                  }`}
                  autoFocus
                />
                {/* Error Message */}
                {isOverLimit && (
                  <p className="text-sm text-red-500 mt-1">
                    Album name must be 32 characters or less (
                    {newAlbumName.length}/32)
                  </p>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleCreateAlbum}
                  disabled={isOverLimit || !newAlbumName.trim()}
                  className={`flex-1 py-2 text-white rounded-lg transition-colors ${
                    isOverLimit || !newAlbumName.trim()
                      ? "bg-blue-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  Create
                </button>
                <button
                  onClick={() => {
                    setIsCreating(false);
                    setNewAlbumName("");
                  }}
                  className="flex-1 py-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors dark:text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsCreating(true)}
              className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">
                <Plus className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              </div>
              <span className="dark:text-white">
                Create new album
              </span>
            </button>
          )}
        </div>

        {/* Existing Albums */}
        <div className="flex-1 overflow-y-auto p-6 overflow-x-hidden no-scrollbar">
          <div className="space-y-2">
            {albums.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <FolderPlus className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No albums yet</p>
                <p className="text-sm">
                  Create your first album above
                </p>
              </div>
            ) : (
              albums.map((album) => (
                <button
                  key={album.id}
                  onClick={() => {
                    onAddToAlbum(album.id);
                    onClose();
                  }}
                  className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors "
                >
                  <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden shrink-0">
                    {album.coverPhotoUrl ? (
                      <img
                        src={album.coverPhotoUrl}
                        alt={album.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <FolderPlus className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                  </div>

                  {/* ADDED min-w-0 HERE */}
                  <div className="flex-1 text-left min-w-0">
                    <div className="dark:text-white truncate">
                      {album.name}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 truncate">
                      {album.photoIds.length}{" "}
                      {album.photoIds.length === 1
                        ? "photo"
                        : "photos"}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}