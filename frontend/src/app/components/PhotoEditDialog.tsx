import { useState } from 'react';
import { X, RotateCw, Crop, Sliders, Image as ImageIcon } from 'lucide-react';
import { Photo } from '../types/photo';

interface PhotoEditDialogProps {
  photo: Photo;
  onClose: () => void;
  onSave: (photoId: string, edits: any) => void;
}

type EditTool = 'crop' | 'filters' | 'adjust';

export function PhotoEditDialog({ photo, onClose, onSave }: PhotoEditDialogProps) {
  const [activeTool, setActiveTool] = useState<EditTool>('crop');
  const [rotation, setRotation] = useState(0);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  const filters = [
    { id: 'none', name: 'Original', filter: '' },
    { id: 'grayscale', name: 'Grayscale', filter: 'grayscale(100%)' },
    { id: 'sepia', name: 'Sepia', filter: 'sepia(100%)' },
    { id: 'vivid', name: 'Vivid', filter: 'saturate(150%) contrast(110%)' },
    { id: 'warm', name: 'Warm', filter: 'sepia(30%) saturate(130%)' },
    { id: 'cool', name: 'Cool', filter: 'hue-rotate(180deg) saturate(120%)' },
    { id: 'vintage', name: 'Vintage', filter: 'sepia(50%) contrast(90%) brightness(110%)' },
    { id: 'dramatic', name: 'Dramatic', filter: 'contrast(150%) saturate(80%)' },
  ];

  const handleSave = () => {
    onSave(photo.id, {
      rotation,
      brightness,
      contrast,
      saturation,
      filter: selectedFilter,
    });
    onClose();
  };

  const getImageStyle = () => {
    const filterStr = selectedFilter
      ? filters.find((f) => f.id === selectedFilter)?.filter || ''
      : '';

    return {
      transform: `rotate(${rotation}deg)`,
      filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) ${filterStr}`,
    };
  };

  return (
    <div className="fixed inset-0 bg-black z-[60] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-black/90">
        <div className="flex items-center gap-4">
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <h2 className="text-lg text-white">Edit Photo</h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            Save
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Image preview */}
        <div className="flex-1 flex items-center justify-center p-8 bg-black">
          <img
            src={photo.url}
            alt={photo.title}
            className="max-w-full max-h-full object-contain"
            style={getImageStyle()}
          />
        </div>

        {/* Edit tools sidebar */}
        <div className="w-80 bg-gray-900 overflow-y-auto">
          {/* Tool tabs */}
          <div className="flex border-b border-gray-700">
            <button
              onClick={() => setActiveTool('crop')}
              className={`flex-1 flex items-center justify-center gap-2 p-4 transition-colors ${
                activeTool === 'crop'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800'
              }`}
            >
              <Crop className="w-5 h-5" />
              <span className="text-sm">Crop</span>
            </button>
            <button
              onClick={() => setActiveTool('filters')}
              className={`flex-1 flex items-center justify-center gap-2 p-4 transition-colors ${
                activeTool === 'filters'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800'
              }`}
            >
              <ImageIcon className="w-5 h-5" />
              <span className="text-sm">Filters</span>
            </button>
            <button
              onClick={() => setActiveTool('adjust')}
              className={`flex-1 flex items-center justify-center gap-2 p-4 transition-colors ${
                activeTool === 'adjust'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800'
              }`}
            >
              <Sliders className="w-5 h-5" />
              <span className="text-sm">Adjust</span>
            </button>
          </div>

          {/* Tool content */}
          <div className="p-4">
            {activeTool === 'crop' && (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-gray-300">Rotation</label>
                    <span className="text-sm text-gray-400">{rotation}°</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0"
                      max="360"
                      step="1"
                      value={rotation}
                      onChange={(e) => setRotation(Number(e.target.value))}
                      className="flex-1"
                    />
                    <button
                      onClick={() => setRotation((prev) => (prev + 90) % 360)}
                      className="p-2 hover:bg-gray-800 rounded transition-colors"
                      title="Rotate 90°"
                    >
                      <RotateCw className="w-5 h-5 text-gray-300" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {['1:1', '4:3', '16:9', '3:2', '2:3', 'Free'].map((ratio) => (
                    <button
                      key={ratio}
                      className="p-2 text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 rounded transition-colors"
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTool === 'filters' && (
              <div className="space-y-3">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setSelectedFilter(filter.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                      selectedFilter === filter.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                    }`}
                  >
                    <div className="w-12 h-12 rounded overflow-hidden">
                      <img
                        src={photo.url}
                        alt={filter.name}
                        className="w-full h-full object-cover"
                        style={{ filter: filter.filter }}
                      />
                    </div>
                    <span className="text-sm">{filter.name}</span>
                  </button>
                ))}
              </div>
            )}

            {activeTool === 'adjust' && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-gray-300">Brightness</label>
                    <span className="text-sm text-gray-400">{brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-gray-300">Contrast</label>
                    <span className="text-sm text-gray-400">{contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-gray-300">Saturation</label>
                    <span className="text-sm text-gray-400">{saturation}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={saturation}
                    onChange={(e) => setSaturation(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <button
                  onClick={() => {
                    setBrightness(100);
                    setContrast(100);
                    setSaturation(100);
                  }}
                  className="w-full p-2 text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 rounded transition-colors"
                >
                  Reset adjustments
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
