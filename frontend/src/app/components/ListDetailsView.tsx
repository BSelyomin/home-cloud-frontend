import { File, Image as ImageIcon, Video, Calendar, Database } from 'lucide-react';
import { Photo } from '../types/photo';
import { useState } from 'react';

interface ListDetailsViewProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
  selectedPhotos?: Set<string>;
  onPhotoSelect?: (photoId: string) => void;
}

export function ListDetailsView({ photos, onPhotoClick, selectedPhotos = new Set(), onPhotoSelect }: ListDetailsViewProps) {
  const getFileIcon = (photo: Photo) => {
    if (photo.url.includes('video')) return Video;
    if (photo.url.match(/\.(jpg|jpeg|png|gif|webp)$/i)) return ImageIcon;
    return File;
  };

  const getFileType = (photo: Photo) => {
    if (photo.url.includes('video')) return 'Video';
    if (photo.url.match(/\.png$/i)) return 'PNG Image';
    if (photo.url.match(/\.(jpg|jpeg)$/i)) return 'JPG Image';
    if (photo.url.match(/\.gif$/i)) return 'GIF Image';
    if (photo.url.match(/\.webp$/i)) return 'WEBP Image';
    return 'Image';
  };

  const getFileSize = () => {
    // Mock file sizes
    return `${(Math.random() * 5 + 0.5).toFixed(2)} MB`;
  };

  const handleRowClick = (photo: Photo, e: React.MouseEvent) => {
    if (selectedPhotos.size > 0 && onPhotoSelect) {
      // If in selection mode, toggle selection
      e.stopPropagation();
      onPhotoSelect(photo.id);
    } else {
      // Otherwise, open the photo
      onPhotoClick(photo);
    }
  };

  const handleCheckboxClick = (photo: Photo, e: React.MouseEvent) => {
    e.stopPropagation();
    onPhotoSelect?.(photo.id);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-600 dark:text-gray-400">
        <div className="col-span-5 flex items-center gap-3">
          <div className="w-5"></div>
          <span>Name</span>
        </div>
        <div className="col-span-2">Type</div>
        <div className="col-span-2">Date</div>
        <div className="col-span-2">Size</div>
        <div className="col-span-1">Location</div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {photos.map((photo) => {
          const Icon = getFileIcon(photo);
          const isSelected = selectedPhotos.has(photo.id);
          
          return (
            <button
              key={photo.id}
              onClick={(e) => handleRowClick(photo, e)}
              className={`w-full grid grid-cols-12 gap-4 px-6 py-3 transition-colors text-left ${
                isSelected 
                  ? 'bg-blue-50 dark:bg-blue-900/20' 
                  : 'hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <div className="col-span-5 flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={(e) => {
                    e.stopPropagation();
                    onPhotoSelect?.(photo.id);
                  }}
                  onClick={(e) => handleCheckboxClick(photo, e)}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <Icon className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                <span className="text-gray-900 dark:text-white truncate">{photo.title}</span>
              </div>
              <div className="col-span-2 flex items-center text-gray-600 dark:text-gray-400 text-sm">
                {getFileType(photo)}
              </div>
              <div className="col-span-2 flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
                <Calendar className="w-4 h-4" />
                {photo.date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
              <div className="col-span-2 flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
                <Database className="w-4 h-4" />
                {getFileSize()}
              </div>
              <div className="col-span-1 flex items-center text-gray-600 dark:text-gray-400 text-sm">
                {photo.location || '-'}
              </div>
            </button>
          );
        })}
      </div>

      {photos.length === 0 && (
        <div className="text-center py-16">
          <File className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-3" />
          <p className="text-gray-600 dark:text-gray-400">No files to display</p>
        </div>
      )}
    </div>
  );
}