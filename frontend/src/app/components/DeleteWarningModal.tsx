import { AlertTriangle } from 'lucide-react';

interface DeleteWarningModalProps {
  onClose: () => void;
  onConfirm: () => void;
  itemCount: number;
}

export function DeleteWarningModal({ onClose, onConfirm, itemCount }: DeleteWarningModalProps) {
  return (
    <div className="fixed inset-0 bg-black/60 z-[70] flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-md w-full">
        {/* Icon */}
        <div className="flex justify-center pt-8 pb-4">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pb-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
            Permanently delete {itemCount} {itemCount === 1 ? 'item' : 'items'}?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            This action cannot be undone. {itemCount === 1 ? 'This item' : 'These items'} will be
            permanently deleted from your account and cannot be recovered.
          </p>

          {/* Warning box */}
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
            <p className="text-sm text-red-800 dark:text-red-300 font-medium">
              ⚠️ This is a permanent action
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
            >
              Delete forever
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
