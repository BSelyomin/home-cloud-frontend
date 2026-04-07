import { X, Link2, Mail, Facebook, Twitter, Copy, Check, Instagram, Download, FileImage } from 'lucide-react';
import { useState } from 'react';

interface ShareDialogProps {
  onClose: () => void;
  selectedCount: number;
}

export function ShareDialog({ onClose, selectedCount }: ShareDialogProps) {
  const [copied, setCopied] = useState(false);
  const [shareMode, setShareMode] = useState<'file' | 'social' | null>(null);
  const [fileType, setFileType] = useState('jpeg');
  const shareLink = 'https://photos.app.goo.gl/example123';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareAsFile = () => {
    console.log('Sharing as file:', fileType);
    onClose();
  };

  const handleShareToSocial = (platform: string) => {
    console.log('Sharing to:', platform);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold dark:text-white">
            Share {selectedCount} {selectedCount === 1 ? 'photo' : 'photos'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5 dark:text-gray-300" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {!shareMode && (
            <>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                How would you like to share?
              </p>
              
              {/* Share as File */}
              <button
                onClick={() => setShareMode('file')}
                className="w-full p-4 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 rounded-lg transition-colors flex items-center gap-4 text-left"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <FileImage className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <div className="font-medium dark:text-white">Share as File</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Download or send files</div>
                </div>
              </button>

              {/* Share to Social Media */}
              <button
                onClick={() => setShareMode('social')}
                className="w-full p-4 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 rounded-lg transition-colors flex items-center gap-4 text-left"
              >
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                  <Twitter className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1">
                  <div className="font-medium dark:text-white">Share to Social Media</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Post to your favorite platforms</div>
                </div>
              </button>
            </>
          )}

          {shareMode === 'file' && (
            <div className="space-y-4">
              <button
                onClick={() => setShareMode(null)}
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-2"
              >
                ← Back
              </button>
              
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                  File type
                </label>
                <select
                  value={fileType}
                  onChange={(e) => setFileType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="jpeg">JPEG (.jpg)</option>
                  <option value="png">PNG (.png)</option>
                  <option value="webp">WebP (.webp)</option>
                  <option value="original">Original format</option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-2 dark:text-gray-300">
                  Share with link
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={shareLink}
                    readOnly
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white text-sm"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <button
                onClick={handleShareAsFile}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download as {fileType.toUpperCase()}
              </button>
            </div>
          )}

          {shareMode === 'social' && (
            <div className="space-y-4">
              <button
                onClick={() => setShareMode(null)}
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-2"
              >
                ← Back
              </button>
              
              <div>
                <label className="block text-sm font-medium mb-3 dark:text-gray-300">
                  Choose platform
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleShareToSocial('Facebook')}
                    className="p-4 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex flex-col items-center gap-2"
                  >
                    <Facebook className="w-8 h-8 text-blue-600" />
                    <span className="text-sm dark:text-white">Facebook</span>
                  </button>
                  <button
                    onClick={() => handleShareToSocial('Twitter')}
                    className="p-4 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex flex-col items-center gap-2"
                  >
                    <Twitter className="w-8 h-8 text-blue-400" />
                    <span className="text-sm dark:text-white">Twitter</span>
                  </button>
                  <button
                    onClick={() => handleShareToSocial('Instagram')}
                    className="p-4 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex flex-col items-center gap-2"
                  >
                    <Instagram className="w-8 h-8 text-pink-600" />
                    <span className="text-sm dark:text-white">Instagram</span>
                  </button>
                  <button
                    onClick={() => handleShareToSocial('Email')}
                    className="p-4 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex flex-col items-center gap-2"
                  >
                    <Mail className="w-8 h-8 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm dark:text-white">Email</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}