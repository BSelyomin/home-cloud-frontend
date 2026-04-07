import { useState, useMemo } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import { SignIn } from "./components/SignIn";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { PhotoGrid } from "./components/PhotoGrid";
import { PhotoViewer } from "./components/PhotoViewer";
import { UserSettings } from "./components/UserSettings";
import { ShareDialog } from "./components/ShareDialog";
import { AlbumDialog } from "./components/AlbumDialog";
import { AlbumsView } from "./components/AlbumsView";
import { AlbumView } from "./components/AlbumView";
import { UploadDialog } from "./components/UploadDialog";
import { SettingsMenu } from "./components/SettingsMenu";
import { HelpPopup } from "./components/HelpPopup";
import { PhotoEditDialog } from "./components/PhotoEditDialog";
import { DeleteWarningModal } from "./components/DeleteWarningModal";
import { SettingsPage } from "./components/SettingsPage";
import { ListDetailsView } from "./components/ListDetailsView";
import { AlbumShareDialog } from "./components/AlbumShareDialog";
import { mockPhotos } from "./data/mockPhotos";
import { Photo, PhotoGroup } from "./types/photo";
import { Album } from "./types/album";
import { SharedAlbum } from "./api/endpoints";
import { uploadPhoto } from "./api/endpoints";
import { useTheme } from "./contexts/ThemeContext";

type GridSize = "small" | "medium" | "large";
type ViewMode = "grid" | "list";

function AppContent() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { gridStyle, setGridStyle } = useTheme();

  const [activeView, setActiveView] = useState("photos");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState<{
    photo: Photo;
    index: number;
  } | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedPhotos, setSelectedPhotos] = useState<
    Set<string>
  >(new Set());
  const [showUserSettings, setShowUserSettings] =
    useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showAlbumDialog, setShowAlbumDialog] = useState(false);
  const [showUploadDialog, setShowUploadDialog] =
    useState(false);
  const [showSettingsMenu, setShowSettingsMenu] =
    useState(false);
  const [showHelpPopup, setShowHelpPopup] = useState(false);

  const [showPhotoEditDialog, setShowPhotoEditDialog] =
    useState(false);
  const [showDeleteWarning, setShowDeleteWarning] =
    useState(false);
  const [showFullSettings, setShowFullSettings] =
    useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [fileTypeFilter, setFileTypeFilter] = useState("all");
  const [selectedAlbum, setSelectedAlbum] =
    useState<Album | null>(null);

  // Photo management state
  const [allPhotos, setAllPhotos] =
    useState<Photo[]>(mockPhotos);
  const [favoritedPhotoIds, setFavoritedPhotoIds] = useState<
    Set<string>
  >(new Set());
  const [deletedPhotoIds, setDeletedPhotoIds] = useState<
    Set<string>
  >(new Set());
  const [archivedPhotoIds, setArchivedPhotoIds] = useState<
    Set<string>
  >(new Set());

  const [albums, setAlbums] = useState<Album[]>([
    {
      id: "1",
      name: "Vacation 2026",
      photoIds: [],
      createdAt: new Date(),
    },
    {
      id: "2",
      name: "Family Photos",
      photoIds: [],
      createdAt: new Date(),
    },
  ]);

  const [sharedAlbums, setSharedAlbums] = useState<
    SharedAlbum[]
  >([]);

  // Shared photo state
  const [sharedPhotoIds, setSharedPhotoIds] = useState<
    Set<string>
  >(new Set());

  // Authentication handlers
  const handleSignIn = () => {
    setIsAuthenticated(true);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setShowUserSettings(false);
  };

  // Filter photos based on active view and file type
  const getFilteredPhotos = () => {
    let filtered = allPhotos.filter((photo) =>
      photo.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase()),
    );

    // Apply file type filter
    if (fileTypeFilter !== "all") {
      filtered = filtered.filter((photo) => {
        switch (fileTypeFilter) {
          case "photos":
            return !photo.url.includes("video");
          case "videos":
            return photo.url.includes("video");
          case "png":
            return photo.url.endsWith(".png");
          case "jpg":
            return photo.url.match(/\.(jpg|jpeg)$/i);
          default:
            return true;
        }
      });
    }

    switch (activeView) {
      case "photos":
        // Exclude deleted and archived photos
        return filtered.filter(
          (photo) =>
            !deletedPhotoIds.has(photo.id) &&
            !archivedPhotoIds.has(photo.id),
        );
      case "favorites":
        return filtered.filter(
          (photo) =>
            favoritedPhotoIds.has(photo.id) &&
            !deletedPhotoIds.has(photo.id),
        );
      case "archive":
        return filtered.filter((photo) =>
          archivedPhotoIds.has(photo.id),
        );
      case "trash":
        return filtered.filter((photo) =>
          deletedPhotoIds.has(photo.id),
        );
      case "sharing":
        // Photos from shared albums
        const sharedPhotoIds = new Set(
          sharedAlbums.flatMap((sa) => {
            const album = albums.find(
              (a) => a.id === sa.albumId,
            );
            return album?.photoIds || [];
          }),
        );
        return filtered.filter((photo) =>
          sharedPhotoIds.has(photo.id),
        );
      default:
        return filtered;
    }
  };

  // Group photos by date
  const photoGroups = useMemo(() => {
    const filtered = getFilteredPhotos();

    const groups = filtered.reduce(
      (acc, photo) => {
        const dateKey = photo.date.toISOString().split("T")[0];
        if (!acc[dateKey]) {
          acc[dateKey] = [];
        }
        acc[dateKey].push(photo);
        return acc;
      },
      {} as Record<string, Photo[]>,
    );

    return Object.entries(groups)
      .map(([date, photos]) => ({
        date,
        photos,
      }))
      .sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime(),
      );
  }, [
    allPhotos,
    searchQuery,
    activeView,
    favoritedPhotoIds,
    deletedPhotoIds,
    archivedPhotoIds,
  ]);

  // Get all photos in order for navigation in viewer
  const viewerPhotos = useMemo(() => {
    return photoGroups.flatMap((group) => group.photos);
  }, [photoGroups]);

  const handlePhotoClick = (
    photo: Photo,
    groupIndex: number,
  ) => {
    // Don't open viewer if in selection mode
    if (selectedPhotos.size > 0) return;

    const globalIndex = viewerPhotos.findIndex(
      (p) => p.id === photo.id,
    );
    setSelectedPhoto({ photo, index: globalIndex });
  };

  const handleNext = () => {
    if (
      selectedPhoto &&
      selectedPhoto.index < viewerPhotos.length - 1
    ) {
      const nextIndex = selectedPhoto.index + 1;
      setSelectedPhoto({
        photo: viewerPhotos[nextIndex],
        index: nextIndex,
      });
    }
  };

  const handlePrevious = () => {
    if (selectedPhoto && selectedPhoto.index > 0) {
      const prevIndex = selectedPhoto.index - 1;
      setSelectedPhoto({
        photo: viewerPhotos[prevIndex],
        index: prevIndex,
      });
    }
  };

  const handlePhotoSelect = (photoId: string) => {
    const newSelected = new Set(selectedPhotos);
    if (newSelected.has(photoId)) {
      newSelected.delete(photoId);
    } else {
      newSelected.add(photoId);
    }
    setSelectedPhotos(newSelected);
  };

  const handleClearSelection = () => {
    setSelectedPhotos(new Set());
  };

  const handleDeleteSelected = () => {
    // Move to trash
    setDeletedPhotoIds(
      new Set([
        ...deletedPhotoIds,
        ...Array.from(selectedPhotos),
      ]),
    );
    setSelectedPhotos(new Set());
  };

  const handleFavoritePhoto = () => {
    // 1. Figure out which photos we are targeting
    const targetPhotoIds = selectedPhoto
      ? [selectedPhoto.photo.id]
      : Array.from(selectedPhotos);

    const newFavorited = new Set(favoritedPhotoIds);

    // 2. Check if every target photo is already favorited
    const allFavorited = targetPhotoIds.every((id) =>
      newFavorited.has(id),
    );

    // 3. Toggle the state
    if (allFavorited) {
      // If all are favorited, unfavorite them
      targetPhotoIds.forEach((id) => newFavorited.delete(id));
    } else {
      // Otherwise, favorite all of them
      targetPhotoIds.forEach((id) => newFavorited.add(id));
    }

    setFavoritedPhotoIds(newFavorited);

    // 4. Clear the selection if we just did a bulk grid action
    if (!selectedPhoto) {
      setSelectedPhotos(new Set());
    }
  };

  const handleDeletePhoto = (photoId: string) => {
    setDeletedPhotoIds(new Set([...deletedPhotoIds, photoId]));
    setSelectedPhoto(null);
  };

  const handleGridLayoutChange = () => {
    setGridStyle((prev) => {
      if (prev === "small") return "medium";
      if (prev === "medium") return "large";
      return "small";
    });
  };

  const handleUserClick = () => {
    setShowUserSettings(true);
  };

  const handleCreateAlbum = (name: string) => {
    // 1. Figure out which photos we are adding based on what's open
    const targetPhotoIds = selectedPhoto
      ? [selectedPhoto.photo.id]
      : Array.from(selectedPhotos);

    // 2. Create the album
    const newAlbum: Album = {
      id: Date.now().toString(),
      name,
      photoIds: targetPhotoIds,
      createdAt: new Date(),
      coverPhotoUrl: allPhotos.find((p) =>
        targetPhotoIds.includes(p.id),
      )?.url,
    };

    setAlbums([...albums, newAlbum]);
    setSelectedPhotos(new Set()); // Clear grid selection
    setShowAlbumDialog(false); // Close the dialog
  };

  const handleAddToAlbum = (albumId: string) => {
    // 1. Figure out which photos we are adding based on what's open
    const targetPhotoIds = selectedPhoto
      ? [selectedPhoto.photo.id]
      : Array.from(selectedPhotos);

    // 2. Add to existing album
    setAlbums(
      albums.map((album) =>
        album.id === albumId
          ? {
              ...album,
              photoIds: [
                ...new Set([
                  ...album.photoIds,
                  ...targetPhotoIds,
                ]),
              ],
              coverPhotoUrl:
                album.coverPhotoUrl ||
                allPhotos.find((p) =>
                  targetPhotoIds.includes(p.id),
                )?.url,
            }
          : album,
      ),
    );

    setSelectedPhotos(new Set()); // Clear grid selection
    setShowAlbumDialog(false); // Close the dialog
  };

  const handleSharePhotos = () => {
    // Create a shared album with selected photos
    const newAlbum: Album = {
      id: `shared-${Date.now()}`,
      name: "Shared Photos",
      photoIds: Array.from(selectedPhotos),
      createdAt: new Date(),
      coverPhotoUrl: allPhotos.find((p) =>
        selectedPhotos.has(p.id),
      )?.url,
    };
    setAlbums([...albums, newAlbum]);

    const sharedAlbum: SharedAlbum = {
      id: Date.now().toString(),
      albumId: newAlbum.id,
      albumName: newAlbum.name,
      sharedWith: [],
      sharedBy: "user@example.com",
      shareLink: `https://photos.app.goo.gl/${Date.now()}`,
      createdAt: new Date(),
      permissions: "view",
    };
    setSharedAlbums([...sharedAlbums, sharedAlbum]);
    setSelectedPhotos(new Set());
  };

  const handleUploadFiles = async (files: File[]) => {
    const newPhotos = await Promise.all(
      files.map((file) => uploadPhoto(file)),
    );
    setAllPhotos([...newPhotos, ...allPhotos]);
  };

  const handleAlbumClick = (album: Album) => {
    setSelectedAlbum(album);
  };

  const handleBackToAlbums = () => {
    setSelectedAlbum(null);
  };

  const getAlbumPhotos = (album: Album) => {
    return allPhotos.filter((photo) =>
      album.photoIds.includes(photo.id),
    );
  };

  // Album handlers
  const handleUpdateAlbum = (id: string, newName: string) => {
    setAlbums(
      albums.map((album) =>
        album.id === id ? { ...album, name: newName } : album,
      ),
    );
  };

  const handleDeleteAlbum = (id: string) => {
    setAlbums(albums.filter((album) => album.id !== id));

    // If the user deletes the album they are currently looking at, kick them back to the grid
    if (selectedAlbum?.id === id) {
      setSelectedAlbum(null);
      setActiveView("albums");
    }
  };

  const handleArchivePhoto = () => {
    // 1. Figure out which photos we are targeting
    const targetPhotoIds = selectedPhoto
      ? [selectedPhoto.photo.id]
      : Array.from(selectedPhotos);

    const newArchived = new Set(archivedPhotoIds);

    // 2. Check if every target photo is already archived
    const allArchived = targetPhotoIds.every((id) =>
      newArchived.has(id),
    );

    // 3. Toggle the state
    if (allArchived) {
      // If all are archived, unarchive them
      targetPhotoIds.forEach((id) => newArchived.delete(id));
    } else {
      // Otherwise, archive all of them
      targetPhotoIds.forEach((id) => newArchived.add(id));
    }

    setArchivedPhotoIds(newArchived);

    // 4. Handle UI cleanup
    if (selectedPhoto) {
      // Close the viewer since the photo is no longer in the main view
      setSelectedPhoto(null);
    } else {
      // Clear the grid selection after a bulk action
      setSelectedPhotos(new Set());
    }
  };

  const handlePermanentDelete = () => {
    // Remove from allPhotos
    setAllPhotos(
      allPhotos.filter(
        (photo) => !selectedPhotos.has(photo.id),
      ),
    );
    setDeletedPhotoIds(
      new Set(
        [...deletedPhotoIds].filter(
          (id) => !selectedPhotos.has(id),
        ),
      ),
    );
    setSelectedPhotos(new Set());
    setShowDeleteWarning(false);
  };

  const handleTogglePhotoShare = (photoId: string) => {
    const newShared = new Set(sharedPhotoIds);
    if (newShared.has(photoId)) {
      newShared.delete(photoId);
    } else {
      newShared.add(photoId);
    }
    setSharedPhotoIds(newShared);
  };

  // Show sign-in page if not authenticated
  if (!isAuthenticated) {
    return <SignIn onSignIn={handleSignIn} />;
  }

  return (
    <div className="flex h-screen bg-white dark:bg-gray-950 overflow-hidden">
      {/* Sidebar - hidden on mobile, shown on desktop */}
      <div
        className={`${isSidebarOpen ? "block" : "hidden"} lg:block fixed lg:relative z-50 h-full`}
      >
        <Sidebar
          activeView={activeView}
          selectedAlbumId={selectedAlbum?.id}
          onViewChange={(view) => {
            setActiveView(view);
            setSelectedAlbum(null);
          }}
          onSettingsClick={() => setShowSettingsMenu(true)}
          onHelpClick={() => setShowHelpPopup(true)}
          albums={albums}
          onAlbumClick={(album) => {
            setActiveView("albums");
            handleAlbumClick(album);
          }}
          onNewAlbumClick={() => {
            setSelectedPhoto(null);
            setSelectedPhotos(new Set());
            setShowAlbumDialog(true);
          }}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
          onGridLayoutChange={handleGridLayoutChange}
          onUserClick={handleUserClick}
          onUploadClick={() => setShowUploadDialog(true)}
          gridSize={gridStyle}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          fileTypeFilter={fileTypeFilter}
          onFileTypeFilterChange={setFileTypeFilter}
        />

        <main className="flex-1 overflow-y-auto no-scrollbar">
          <div className="max-w-[1600px] mx-auto p-4 lg:p-8">
            {activeView === "photos" &&
              !selectedAlbum &&
              (viewMode === "grid" ? (
                <PhotoGrid
                  onFavoriteSelected={handleFavoritePhoto}
                  photoGroups={photoGroups}
                  onPhotoClick={handlePhotoClick}
                  selectedPhotos={selectedPhotos}
                  onPhotoSelect={handlePhotoSelect}
                  onClearSelection={handleClearSelection}
                  onDeleteSelected={handleDeleteSelected}
                  onMoveToAlbum={() => setShowAlbumDialog(true)}
                  onArchiveSelected={handleArchivePhoto}
                  onShareSelected={() => {
                    handleSharePhotos();
                    setShowShareDialog(true);
                  }}
                  gridSize={gridStyle}
                />
              ) : (
                <ListDetailsView
                  photos={viewerPhotos}
                  onPhotoClick={(photo) => {
                    const globalIndex = viewerPhotos.findIndex(
                      (p) => p.id === photo.id,
                    );
                    setSelectedPhoto({
                      photo,
                      index: globalIndex,
                    });
                  }}
                />
              ))}
            {activeView === "favorites" &&
              (photoGroups.length > 0 ? (
                <PhotoGrid
                  onFavoriteSelected={handleFavoritePhoto}
                  photoGroups={photoGroups}
                  onPhotoClick={handlePhotoClick}
                  selectedPhotos={selectedPhotos}
                  onPhotoSelect={handlePhotoSelect}
                  onClearSelection={handleClearSelection}
                  onDeleteSelected={handleDeleteSelected}
                  onArchiveSelected={handleArchivePhoto}
                  onMoveToAlbum={() => setShowAlbumDialog(true)}
                  onShareSelected={() => {
                    handleSharePhotos();
                    setShowShareDialog(true);
                  }}
                  gridSize={gridStyle}
                />
              ) : (
                <div className="text-center py-16">
                  <h2 className="text-2xl mb-2 dark:text-white">
                    No favorites yet
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Add photos to your favorites to see them
                    here
                  </p>
                </div>
              ))}
            {activeView === "sharing" &&
              (sharedAlbums.length > 0 ? (
                <div>
                  <h1 className="text-3xl mb-6 dark:text-white">
                    Shared Albums
                  </h1>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {sharedAlbums.map((sa) => {
                      const album = albums.find(
                        (a) => a.id === sa.albumId,
                      );
                      if (!album) return null;
                      return (
                        <div
                          key={sa.id}
                          onClick={() =>
                            handleAlbumClick(album)
                          }
                          className="group cursor-pointer"
                        >
                          <div className="relative aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden mb-2">
                            {album.coverPhotoUrl && (
                              <img
                                src={album.coverPhotoUrl}
                                alt={album.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                              />
                            )}
                          </div>
                          <h3 className="font-medium dark:text-white">
                            {album.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Shared with{" "}
                            {sa.sharedWith.length || 0} people
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="text-center py-16">
                  <h2 className="text-2xl mb-2 dark:text-white">
                    No shared albums
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Create shared albums to collaborate with
                    others
                  </p>
                </div>
              ))}
            {activeView === "trash" &&
              (photoGroups.length > 0 ? (
                viewMode === "grid" ? (
                  <PhotoGrid
                    onFavoriteSelected={handleFavoritePhoto}
                    photoGroups={photoGroups}
                    onPhotoClick={handlePhotoClick}
                    selectedPhotos={selectedPhotos}
                    onPhotoSelect={handlePhotoSelect}
                    onClearSelection={handleClearSelection}
                    onArchiveSelected={handleArchivePhoto}
                    onDeleteSelected={() => {
                      setShowDeleteWarning(true);
                    }}
                    onMoveToAlbum={() =>
                      setShowAlbumDialog(true)
                    }
                    onShareSelected={() =>
                      setShowShareDialog(true)
                    }
                    gridSize={gridStyle}
                  />
                ) : (
                  <ListDetailsView
                    photos={viewerPhotos}
                    onPhotoClick={(photo) => {
                      const globalIndex =
                        viewerPhotos.findIndex(
                          (p) => p.id === photo.id,
                        );
                      setSelectedPhoto({
                        photo,
                        index: globalIndex,
                      });
                    }}
                  />
                )
              ) : (
                <div className="text-center py-16">
                  <h2 className="text-2xl mb-2 dark:text-white">
                    Trash is empty
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Items you delete will appear here for 60
                    days
                  </p>
                </div>
              ))}
            {activeView === "archive" &&
              (photoGroups.length > 0 ? (
                <PhotoGrid
                  onFavoriteSelected={handleFavoritePhoto}
                  photoGroups={photoGroups}
                  onPhotoClick={handlePhotoClick}
                  selectedPhotos={selectedPhotos}
                  onPhotoSelect={handlePhotoSelect}
                  onClearSelection={handleClearSelection}
                  onArchiveSelected={handleArchivePhoto}
                  onDeleteSelected={handleDeleteSelected}
                  onMoveToAlbum={() => setShowAlbumDialog(true)}
                  onShareSelected={() =>
                    setShowShareDialog(true)
                  }
                  gridSize={gridStyle}
                />
              ) : (
                <div className="text-center py-16">
                  <h2 className="text-2xl mb-2 dark:text-white">
                    No archived photos
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Archive photos to hide them from your main
                    view
                  </p>
                </div>
              ))}
            {activeView === "albums" && !selectedAlbum && (
              <AlbumsView
                albums={albums}
                onAlbumClick={handleAlbumClick}
              />
            )}
            {selectedAlbum && (
              <AlbumView
                album={selectedAlbum}
                photos={getAlbumPhotos(selectedAlbum)}
                onBack={handleBackToAlbums}
                onPhotoClick={handlePhotoClick}
              />
            )}
          </div>
        </main>
      </div>

      {/* Photo viewer modal */}
      {selectedPhoto && (
        <PhotoViewer
          onMoveToAlbum={() => setShowAlbumDialog(true)}
          photo={selectedPhoto.photo}
          onClose={() => setSelectedPhoto(null)}
          onNext={handleNext}
          onPrevious={handlePrevious}
          hasNext={
            selectedPhoto.index < viewerPhotos.length - 1
          }
          hasPrevious={selectedPhoto.index > 0}
          onFavorite={handleFavoritePhoto}
          onDelete={() =>
            handleDeletePhoto(selectedPhoto.photo.id)
          }
          onShare={() => {
            handleTogglePhotoShare(selectedPhoto.photo.id);
            setShowShareDialog(true);
          }}
          onDownload={() => console.log("Download photo")}
          isFavorited={favoritedPhotoIds.has(
            selectedPhoto.photo.id,
          )}
          onEdit={() => setShowPhotoEditDialog(true)}
          onArchive={handleArchivePhoto}
        />
      )}

      {/* Photo Edit Dialog */}
      {showPhotoEditDialog && selectedPhoto && (
        <PhotoEditDialog
          photo={selectedPhoto.photo}
          onClose={() => setShowPhotoEditDialog(false)}
          onSave={(photoId, edits) => {
            console.log("Save edits:", photoId, edits);
            setShowPhotoEditDialog(false);
          }}
        />
      )}

      {/* User Settings Dialog */}
      {showUserSettings && (
        <UserSettings
          onClose={() => setShowUserSettings(false)}
          onSignOut={handleSignOut}
          onOpenFullSettings={() => {
            setShowUserSettings(false);
            setShowFullSettings(true);
          }}
        />
      )}

      {/* Full Settings Page */}
      {showFullSettings && (
        <SettingsPage
          onClose={() => setShowFullSettings(false)}
        />
      )}

      {/* Delete Warning Modal */}
      {showDeleteWarning && (
        <DeleteWarningModal
          onClose={() => setShowDeleteWarning(false)}
          onConfirm={handlePermanentDelete}
          itemCount={selectedPhotos.size}
        />
      )}

      {/* Share Dialog */}
      {showShareDialog && (
        <ShareDialog
          onClose={() => setShowShareDialog(false)}
          selectedCount={selectedPhotos.size}
        />
      )}

      {/* Album Dialog */}
      {showAlbumDialog && (
        <AlbumDialog
          onClose={() => setShowAlbumDialog(false)}
          albums={albums}
          // Calculate this dynamically based on what is open:
          selectedPhotoIds={
            selectedPhoto
              ? [selectedPhoto.photo.id] // If viewer is open, just use this one photo
              : Array.from(selectedPhotos) // Otherwise, use the batch grid selection
          }
          onAddToAlbum={handleAddToAlbum}
          onCreateAlbum={handleCreateAlbum}
        />
      )}

      {/* Upload Dialog */}
      {showUploadDialog && (
        <UploadDialog
          onClose={() => setShowUploadDialog(false)}
          onUpload={handleUploadFiles}
        />
      )}

      {/* Settings Menu */}
      {showSettingsMenu && (
        <SettingsMenu
          onClose={() => setShowSettingsMenu(false)}
        />
      )}

      {/* Help Popup */}
      {showHelpPopup && (
        <HelpPopup onClose={() => setShowHelpPopup(false)} />
      )}

      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;