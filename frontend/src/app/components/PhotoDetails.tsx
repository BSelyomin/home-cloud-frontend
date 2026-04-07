import { X, MapPin, Calendar, Camera, FileText } from 'lucide-react';
import { Photo } from '../types/photo';
import { useState } from 'react';

interface PhotoDetailsProps {
  photo: Photo;
  onClose: () => void;
  onUpdateDescription?: (description: string) => void;
  onUpdateLocation?: (location: string) => void;
}

export function PhotoDetails({
  photo,
  onClose,
  onUpdateDescription,
  onUpdateLocation,
}: PhotoDetailsProps) {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [isEditingLocation, setIsEditingLocation] = useState(false);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZoneName: 'short',
    }).format(date);
  };

  const formatFileSize = (width: number, height: number) => {
    // Mock file size calculation
    const pixels = width * height;
    const bytes = pixels * 3; // Rough estimate for JPEG
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const handleSaveDescription = () => {
    if (onUpdateDescription) {
      onUpdateDescription(description);
    }
    setIsEditingDescription(false);
  };

  const handleSaveLocation = () => {
    if (onUpdateLocation) {
      onUpdateLocation(location);
    }
    setIsEditingLocation(false);
  };

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-white dark:bg-gray-800 shadow-xl z-50 flex flex-col border-l border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg dark:text-white">Info</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
        >
          <X className="w-5 h-5 dark:text-gray-300" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Description */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <h3 className="text-sm font-medium dark:text-white">Description</h3>
          </div>
          {isEditingDescription ? (
            <div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add a description"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white resize-none"
                rows={3}
                autoFocus
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={handleSaveDescription}
                  className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setIsEditingDescription(false);
                    setDescription('');
                  }}
                  className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded transition-colors dark:text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsEditingDescription(true)}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              Add a description
            </button>
          )}
        </div>

        {/* Details */}
        <div>
          <h3 className="text-sm font-medium mb-3 dark:text-white">Details</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-gray-600 dark:text-gray-400 mt-0.5" />
              <div>
                <div className="text-gray-600 dark:text-gray-400">Date</div>
                <div className="dark:text-white">{formatDate(photo.date)}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Camera className="w-4 h-4 text-gray-600 dark:text-gray-400 mt-0.5" />
              <div>
                <div className="text-gray-600 dark:text-gray-400">File name</div>
                <div className="dark:text-white">{photo.title}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="w-4 h-4 text-gray-600 dark:text-gray-400 mt-0.5" />
              <div>
                <div className="text-gray-600 dark:text-gray-400">Dimensions</div>
                <div className="dark:text-white">
                  {photo.width} × {photo.height}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="w-4 h-4 text-gray-600 dark:text-gray-400 mt-0.5" />
              <div>
                <div className="text-gray-600 dark:text-gray-400">Size</div>
                <div className="dark:text-white">
                  {formatFileSize(photo.width, photo.height)}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="w-4 h-4 text-gray-600 dark:text-gray-400 mt-0.5" />
              <div>
                <div className="text-gray-600 dark:text-gray-400">Uploaded from</div>
                <div className="dark:text-white">Web browser</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="w-4 h-4 text-gray-600 dark:text-gray-400 mt-0.5" />
              <div>
                <div className="text-gray-600 dark:text-gray-400">Backup status</div>
                <div className="dark:text-white">
                  Backed up ({formatFileSize(photo.width, photo.height)})
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="w-4 h-4 text-gray-600 dark:text-gray-400 mt-0.5" />
              <div>
                <div className="text-gray-600 dark:text-gray-400">Quality</div>
                <div className="dark:text-white">
                  Original quality.{' '}
                  <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                    Learn more
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Location */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <h3 className="text-sm font-medium dark:text-white">Location</h3>
          </div>
          {isEditingLocation ? (
            <div>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Add a location"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                autoFocus
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={handleSaveLocation}
                  className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setIsEditingLocation(false);
                    setLocation('');
                  }}
                  className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded transition-colors dark:text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsEditingLocation(true)}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              Add a location
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
