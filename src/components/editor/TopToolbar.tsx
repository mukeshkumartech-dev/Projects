import { useEditor } from './EditorContext';
import { PerceptionToggles } from './PerceptionToggles';
import { ShareModal } from './ShareModal';
import { Button } from '@/components/ui/button';
import {
    Save,
    Eye,
    Monitor,
    Smartphone,
    Undo,
    Redo,
    ZoomIn,
    ZoomOut,
    Settings,
    Search,
    HelpCircle,
    Wrench,
    ChevronDown
} from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';

interface TopToolbarProps {
    portfolioName: string;
    onSave: () => void;
    onPreview?: () => void;
    viewMode: 'desktop' | 'mobile';
    setViewMode: (mode: 'desktop' | 'mobile') => void;
}

export const TopToolbar = ({
    portfolioName,
    onSave,
    onPreview,
    viewMode,
    setViewMode
}: TopToolbarProps) => {
    const editor = useEditor();
    const [zoom, setZoom] = useState(100);
    const [showZoomSlider, setShowZoomSlider] = useState(false);
    const [showToolsMenu, setShowToolsMenu] = useState(false);
    const [showRulers, setShowRulers] = useState(false);
    const [showGridlines, setShowGridlines] = useState(false);
    const [snapToGrid, setSnapToGrid] = useState(false);

    const handleZoomChange = (value: number[]) => {
        setZoom(value[0]);
        // Apply zoom to canvas
        const canvas = document.querySelector('.editor-canvas-container') as HTMLElement;
        if (canvas) {
            canvas.style.transform = `scale(${value[0] / 100})`;
            canvas.style.transformOrigin = 'top center';
        }
    };

    return (
        <div className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 relative z-50">
            {/* Left Section */}
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                        Site
                    </Button>
                    <Button variant="ghost" size="sm">
                        <Settings className="w-4 h-4" />
                    </Button>
                </div>

                <div className="h-6 w-px bg-slate-300" />

                {/* Tools Dropdown */}
                <div className="relative">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowToolsMenu(!showToolsMenu)}
                        className="flex items-center gap-1"
                    >
                        <Wrench className="w-4 h-4" />
                        Tools
                        <ChevronDown className="w-3 h-3" />
                    </Button>
                    {showToolsMenu && (
                        <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl border border-slate-200 py-2 min-w-[200px] z-50">
                            <label className="flex items-center justify-between px-4 py-2 hover:bg-slate-50 cursor-pointer">
                                <span className="text-sm">Rulers</span>
                                <input
                                    type="checkbox"
                                    checked={showRulers}
                                    onChange={(e) => setShowRulers(e.target.checked)}
                                    className="rounded"
                                />
                            </label>
                            <label className="flex items-center justify-between px-4 py-2 hover:bg-slate-50 cursor-pointer">
                                <span className="text-sm">Gridlines</span>
                                <input
                                    type="checkbox"
                                    checked={showGridlines}
                                    onChange={(e) => setShowGridlines(e.target.checked)}
                                    className="rounded"
                                />
                            </label>
                            <label className="flex items-center justify-between px-4 py-2 hover:bg-slate-50 cursor-pointer">
                                <span className="text-sm">Snap to Grid</span>
                                <input
                                    type="checkbox"
                                    checked={snapToGrid}
                                    onChange={(e) => setSnapToGrid(e.target.checked)}
                                    className="rounded"
                                />
                            </label>
                        </div>
                    )}
                </div>

                <div className="h-6 w-px bg-slate-300" />

                <span className="text-sm font-semibold text-slate-700">
                    {portfolioName}
                </span>
            </div>

            {/* Center Section */}
            <div className="flex items-center gap-2">
                {/* Feature 1: Perception Mode Toggles */}
                <PerceptionToggles />

                <div className="h-6 w-px bg-slate-300" />

                {/* Feature 6: Focus Mode Toggle */}
                <div className="flex items-center gap-2">
                    <label className="flex items-center gap-2 text-sm text-slate-600 font-medium cursor-pointer hover:bg-slate-100 px-2 py-1 rounded transition-colors" title="Toggle Focus Mode (Remove distractions)">
                        <input
                            type="checkbox"
                            checked={editor.isFocusMode}
                            onChange={(e) => editor.setIsFocusMode(e.target.checked)}
                            className="hidden"
                        />
                        <div className={`w-8 h-4 rounded-full relative transition-colors ${editor.isFocusMode ? 'bg-primary' : 'bg-slate-300'}`}>
                            <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all shadow-sm ${editor.isFocusMode ? 'left-4.5' : 'left-0.5'}`} style={{ left: editor.isFocusMode ? 'calc(100% - 14px)' : '2px' }} />
                        </div>
                        <span className="hidden xl:inline">Focus</span>
                    </label>
                </div>

                <div className="h-6 w-px bg-slate-300" />

                {/* Device Toggle */}
                <div className="flex items-center bg-slate-100 rounded-lg p-1">
                    <button
                        onClick={() => setViewMode('desktop')}
                        className={`
              px-3 py-1.5 rounded-md flex items-center gap-2 text-sm font-medium
              transition-all
              ${viewMode === 'desktop'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-600 hover:text-slate-900'
                            }
            `}
                    >
                        <Monitor className="w-4 h-4" />
                        <span className="hidden lg:inline">Desktop</span>
                    </button>
                    <button
                        onClick={() => setViewMode('mobile')}
                        className={`
              px-3 py-1.5 rounded-md flex items-center gap-2 text-sm font-medium
              transition-all
              ${viewMode === 'mobile'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-600 hover:text-slate-900'
                            }
            `}
                    >
                        <Smartphone className="w-4 h-4" />
                        <span className="hidden lg:inline">Mobile</span>
                    </button>
                </div>

                <div className="h-6 w-px bg-slate-300" />

                {/* Undo/Redo */}
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={editor.undo}
                        disabled={!editor.canUndo}
                        title="Undo (Ctrl+Z)"
                    >
                        <Undo className="w-4 h-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={editor.redo}
                        disabled={!editor.canRedo}
                        title="Redo (Ctrl+Y)"
                    >
                        <Redo className="w-4 h-4" />
                    </Button>
                </div>

                <div className="h-6 w-px bg-slate-300" />

                {/* Zoom Control */}
                <div className="relative">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowZoomSlider(!showZoomSlider)}
                        className="min-w-[80px]"
                    >
                        {zoom}%
                    </Button>

                    {showZoomSlider && (
                        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-white rounded-lg shadow-lg border border-slate-200 p-4 w-64 animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="flex items-center gap-3">
                                <ZoomOut className="w-4 h-4 text-slate-500" />
                                <Slider
                                    value={[zoom]}
                                    onValueChange={handleZoomChange}
                                    min={25}
                                    max={200}
                                    step={25}
                                    className="flex-1"
                                />
                                <ZoomIn className="w-4 h-4 text-slate-500" />
                            </div>
                            <div className="flex justify-between mt-3 text-xs text-slate-500">
                                <span>25%</span>
                                <span>100%</span>
                                <span>200%</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    title="Help"
                    onClick={() => {
                        window.open('https://docs.example.com/editor-help', '_blank');
                    }}
                >
                    <HelpCircle className="w-4 h-4" />
                </Button>

                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    title="Search"
                    onClick={() => {
                        const searchQuery = prompt('Search for elements or settings:');
                        if (searchQuery) {
                            // Implement search functionality
                            console.log('Searching for:', searchQuery);
                        }
                    }}
                >
                    <Search className="w-4 h-4" />
                </Button>

                <div className="h-6 w-px bg-slate-300" />

                <Button variant="outline" size="sm" onClick={onPreview}>
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                </Button>

                {/* Feature 5: Share Mode */}
                <ShareModal portfolioId="current" />

                <Button size="sm" onClick={onSave} className="bg-blue-600 hover:bg-blue-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save
                </Button>

                {/* Feature 8: Confidence Micro-Copy & Publish */}
                <div className="flex flex-col items-end">
                    <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => {
                            if (confirm('Are you ready to publish your portfolio? This will make it live.')) {
                                onSave();
                                setTimeout(() => {
                                    alert('Portfolio published successfully!');
                                }, 500);
                            }
                        }}
                    >
                        Publish
                    </Button>
                    <span className="text-[10px] text-slate-400 font-medium mt-1 hidden md:inline-block">
                        Build your future 🚀
                    </span>
                </div>
            </div>
        </div>
    );
};
