import { Search, Menu, Plus, Grid3x3, Grid2x2, LayoutGrid, MoreVertical, Filter, List } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { MoreMenu } from './MoreMenu';
import { useTheme } from '../contexts/ThemeContext';

type GridSize = 'small' | 'medium' | 'large';
type ViewMode = 'grid' | 'list';

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onMenuClick: () => void;
  onGridLayoutChange: () => void;
  onUserClick: () => void;
  onUploadClick: () => void;
  gridSize?: GridSize;
  viewMode?: ViewMode;
  onViewModeChange?: (mode: ViewMode) => void;
  fileTypeFilter?: string;
  onFileTypeFilterChange?: (filter: string) => void;
  onGridSizeChange?: (size: GridSize) => void;
}

export function TopBar({
  searchQuery,
  onSearchChange,
  onMenuClick,
  onGridLayoutChange,
  onUserClick,
  onUploadClick,
  gridSize = 'medium',
  viewMode = 'grid',
  onViewModeChange,
  fileTypeFilter = 'all',
  onFileTypeFilterChange,
  onGridSizeChange,
}: TopBarProps) {
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [moreMenuPosition, setMoreMenuPosition] = useState({ x: 0, y: 0 });
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showViewMenu, setShowViewMenu] = useState(false);
  const filterMenuRef = useRef<HTMLDivElement>(null);
  const viewMenuRef = useRef<HTMLDivElement>(null);
  const { gridStyle, setGridStyle } = useTheme();

  const handleMoreClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMoreMenuPosition({ x: rect.right, y: rect.bottom + 5 });
    setShowMoreMenu(!showMoreMenu);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (filterMenuRef.current && !filterMenuRef.current.contains(e.target as Node)) {
        setShowFilterMenu(false);
      }
      if (viewMenuRef.current && !viewMenuRef.current.contains(e.target as Node)) {
        setShowViewMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getGridIcon = () => {
    if (viewMode === 'list') return List;
    switch (gridStyle) {
      case 'small':
        return Grid3x3;
      case 'medium':
        return Grid2x2;
      case 'large':
        return LayoutGrid;
      default:
        return Grid3x3;
    }
  };

  const GridIcon = getGridIcon();

  const handleGridSizeSelect = (size: GridSize) => {
    setGridStyle(size);
    onGridSizeChange?.(size);
    if (viewMode === 'list') {
      onViewModeChange?.('grid');
    }
    setShowViewMenu(false);
  };

  const handleListViewSelect = () => {
    onViewModeChange?.('list');
    setShowViewMenu(false);
  };

  const fileTypes = [
    { value: 'all', label: 'All files' },
    { value: 'photos', label: 'Photos only' },
    { value: 'videos', label: 'Videos only' },
    { value: 'png', label: 'PNG images' },
    { value: 'jpg', label: 'JPG images' },
  ];

  return (
    <>
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 h-16 flex items-center px-4 gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
        >
          <Menu className="w-6 h-6 dark:text-gray-300" />
        </button>

        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search your photos"
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-gray-700 transition-all"
            />
          </div>
        </div>

        {/* Push everything to the right */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={onUploadClick}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            title="Upload"
          >
            <Plus className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>

          {/* File type filter */}
          <div className="relative" ref={filterMenuRef}>
            <button
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors ${
                fileTypeFilter !== 'all' ? 'bg-blue-100 dark:bg-blue-900' : ''
              }`}
              title="Filter by file type"
            >
              <Filter className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
            {showFilterMenu && (
              <div className="absolute right-0 top-12 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2 min-w-[200px] z-50">
                {fileTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => {
                      onFileTypeFilterChange?.(type.value);
                      setShowFilterMenu(false);
                    }}
                    className={`w-full flex items-center px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left ${
                      fileTypeFilter === type.value
                        ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                        : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* View mode toggle */}
          <div className="relative" ref={viewMenuRef}>
            <button
              onClick={() => setShowViewMenu(!showViewMenu)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              title="Change view"
            >
              <GridIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
            {showViewMenu && (
              <div className="absolute right-0 top-12 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2 min-w-[200px] z-50">
                <div className="px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Grid Size
                </div>
                <button
                  onClick={() => handleGridSizeSelect('small')}
                  className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                    gridStyle === 'small' && viewMode === 'grid'
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-900 dark:text-white'
                  }`}
                >
                  <Grid3x3 className="w-5 h-5" />
                  <span>Small</span>
                </button>
                <button
                  onClick={() => handleGridSizeSelect('medium')}
                  className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                    gridStyle === 'medium' && viewMode === 'grid'
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-900 dark:text-white'
                  }`}
                >
                  <Grid2x2 className="w-5 h-5" />
                  <span>Medium</span>
                </button>
                <button
                  onClick={() => handleGridSizeSelect('large')}
                  className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                    gridStyle === 'large' && viewMode === 'grid'
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-900 dark:text-white'
                  }`}
                >
                  <LayoutGrid className="w-5 h-5" />
                  <span>Large</span>
                </button>
                <div className="border-t border-gray-200 dark:border-gray-700 my-2" />
                <button
                  onClick={handleListViewSelect}
                  className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                    viewMode === 'list'
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-900 dark:text-white'
                  }`}
                >
                  <List className="w-5 h-5" />
                  <span>List view</span>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={handleMoreClick}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            title="More options"
          >
            <MoreVertical className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
          <button
            onClick={onUserClick}
            className="w-9 h-9 rounded-full flex items-center justify-center text-white ml-2 hover:opacity-90 transition-opacity"
            style={{ backgroundColor: 'var(--accent-color, #3b82f6)' }}
            title="Account"
          >
            U
          </button>
        </div>
      </div>

      {showMoreMenu && (
        <MoreMenu onClose={() => setShowMoreMenu(false)} position={moreMenuPosition} />
      )}
    </>
  );
}