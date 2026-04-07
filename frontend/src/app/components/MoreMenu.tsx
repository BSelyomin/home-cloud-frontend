import { Download, Trash2, Info, Star, FolderInput, Clock } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface MoreMenuProps {
  onClose: () => void;
  position: { x: number; y: number };
}

export function MoreMenu({ onClose, position }: MoreMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const menuItems = [
    { icon: Download, label: 'Download all', action: () => console.log('Download') },
    { icon: Star, label: 'Add to favorites', action: () => console.log('Favorite') },
    { icon: FolderInput, label: 'Move to archive', action: () => console.log('Archive') },
    { icon: Clock, label: 'View activity', action: () => console.log('Activity') },
    { icon: Info, label: 'Details', action: () => console.log('Details') },
    { icon: Trash2, label: 'Delete', action: () => console.log('Delete'), danger: true },
  ];

  return (
    <div
      ref={menuRef}
      className="fixed bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2 min-w-[200px] z-50"
      style={{ top: position.y, right: `calc(100vw - ${position.x}px)` }}
    >
      {menuItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <button
            key={index}
            onClick={() => {
              item.action();
              onClose();
            }}
            className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
              item.danger ? 'text-red-600 dark:text-red-400' : 'dark:text-white'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
