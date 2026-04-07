import { X, Link2, Mail, Copy, Check, Trash2, Settings } from 'lucide-react';
import { useState } from 'react';
import { Album } from '../types/album';

interface AlbumShareDialogProps {
  album: Album;
  onClose: () => void;
  sharedWith?: string[];
  onUpdateSharing?: (albumId: string, sharedWith: string[], permissions: 'view' | 'edit') => void;
}

export function AlbumShareDialog({ album, onClose, sharedWith = [], onUpdateSharing }: AlbumShareDialogProps) {
  const [copied, setCopied] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [members, setMembers] = useState<Array<{ email: string; permission: 'view' | 'edit' }>>(
    sharedWith.map(email => ({ email, permission: 'view' as const }))
  );
  const [linkPermission, setLinkPermission] = useState<'view' | 'edit'>('view');
  
  const shareLink = `https://photos.app.goo.gl/album/${album.id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddMember = () => {
    if (emailInput && emailInput.includes('@')) {
      setMembers([...members, { email: emailInput, permission: 'view' }]);
      setEmailInput('');
    }
  };

  const handleRemoveMember = (email: string) => {
    setMembers(members.filter(m => m.email !== email));
  };

  const handlePermissionChange = (email: string, permission: 'view' | 'edit') => {
    setMembers(members.map(m => m.email === email ? { ...m, permission } : m));
  };

  const handleSave = () => {
    onUpdateSharing?.(album.id, members.map(m => m.email), linkPermission);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h2 className="text-xl font-semibold dark:text-white">
              Share "{album.name}"
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {members.length} {members.length === 1 ? 'person' : 'people'} can access
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5 dark:text-gray-300" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Add people */}
          <div>
            <label className="block text-sm font-medium mb-2 dark:text-gray-300">
              Invite people
            </label>
            <div className="flex gap-2">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddMember()}
                placeholder="Enter email address"
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
              <button
                onClick={handleAddMember}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Members list */}
          {members.length > 0 && (
            <div>
              <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                People with access
              </label>
              <div className="space-y-2">
                {members.map((member) => (
                  <div
                    key={member.email}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                        {member.email[0].toUpperCase()}
                      </div>
                      <div>
                        <div className="text-sm font-medium dark:text-white">{member.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={member.permission}
                        onChange={(e) => handlePermissionChange(member.email, e.target.value as 'view' | 'edit')}
                        className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="view">Can view</option>
                        <option value="edit">Can edit</option>
                      </select>
                      <button
                        onClick={() => handleRemoveMember(member.email)}
                        className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Share link */}
          <div>
            <label className="block text-sm font-medium mb-2 dark:text-gray-300">
              Share with link
            </label>
            <div className="space-y-3">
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
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm dark:text-gray-300">Anyone with the link</span>
                <select
                  value={linkPermission}
                  onChange={(e) => setLinkPermission(e.target.value as 'view' | 'edit')}
                  className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="view">Can view</option>
                  <option value="edit">Can edit</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
