import { useEditor } from './EditorContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { X, AlignLeft, AlignCenter, AlignRight, AlignJustify } from 'lucide-react';
import { useState, useEffect } from 'react';

export const PropertyPanel = () => {
    const { selectedElement, setSelectedElement, triggerRefreshOverlay, pushHistory } = useEditor();
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [size, setSize] = useState({ width: 0, height: 0 });
    const [animation, setAnimation] = useState('none');
    const [activeTab, setActiveTab] = useState('layout');

    useEffect(() => {
        if (!selectedElement) return;

        const rect = selectedElement.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(selectedElement);

        setPosition({
            x: parseInt(computedStyle.left) || rect.left,
            y: parseInt(computedStyle.top) || rect.top
        });

        setSize({
            width: rect.width,
            height: rect.height
        });
    }, [selectedElement]);

    // Listen for tab change events from SelectionToolbar
    useEffect(() => {
        const handleTabChange = (event: CustomEvent) => {
            setActiveTab(event.detail);
        };

        window.addEventListener('openPropertyTab', handleTabChange as EventListener);

        return () => {
            window.removeEventListener('openPropertyTab', handleTabChange as EventListener);
        };
    }, []);

    if (!selectedElement) {
        return (
            <div className="w-80 bg-white border-l h-full p-4 flex flex-col items-center justify-center text-muted-foreground text-sm">
                <p>Select an element to edit properties</p>
            </div>
        );
    }

    const handleStyleChange = (property: string, value: string) => {
        if (!selectedElement) return;
        selectedElement.style.setProperty(property, value);
        triggerRefreshOverlay();
        setTimeout(() => pushHistory(), 300);
    };

    const handleTextChange = (value: string) => {
        if (!selectedElement) return;
        selectedElement.innerText = value;
        triggerRefreshOverlay();
        setTimeout(() => pushHistory(), 300);
    };

    const handlePositionChange = (axis: 'x' | 'y', value: number) => {
        if (!selectedElement) return;
        if (axis === 'x') {
            selectedElement.style.left = `${value}px`;
            selectedElement.style.position = 'absolute';
            setPosition({ ...position, x: value });
        } else {
            selectedElement.style.top = `${value}px`;
            selectedElement.style.position = 'absolute';
            setPosition({ ...position, y: value });
        }
        triggerRefreshOverlay();
        setTimeout(() => pushHistory(), 300);
    };

    const handleSizeChange = (dimension: 'width' | 'height', value: number) => {
        if (!selectedElement) return;
        selectedElement.style[dimension] = `${value}px`;
        setSize({ ...size, [dimension]: value });
        triggerRefreshOverlay();
        setTimeout(() => pushHistory(), 300);
    };

    const applyAnimation = (animationType: string) => {
        if (!selectedElement) return;
        setAnimation(animationType);

        // Add animation class
        selectedElement.setAttribute('data-animation', animationType);

        // Apply animation styles
        const animations: Record<string, string> = {
            'fade-in': 'opacity 0.6s ease-in',
            'slide-up': 'transform 0.6s ease-out',
            'slide-down': 'transform 0.6s ease-out',
            'slide-left': 'transform 0.6s ease-out',
            'slide-right': 'transform 0.6s ease-out',
            'bounce': 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            'zoom-in': 'transform 0.6s ease-out, opacity 0.6s ease-out',
        };

        if (animations[animationType]) {
            selectedElement.style.transition = animations[animationType];
        }

        setTimeout(() => pushHistory(), 300);
    };

    const isImage = selectedElement.tagName === 'IMG';
    const isText = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SPAN', 'DIV', 'LI', 'A'].includes(selectedElement.tagName);

    return (
        <div className="w-80 bg-white border-l h-full flex flex-col shadow-xl animate-in slide-in-from-right-10 overflow-y-auto z-50">
            <div className="p-4 border-b flex items-center justify-between bg-slate-50">
                <span className="font-medium text-sm">
                    Edit {selectedElement.tagName.toLowerCase()}
                </span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setSelectedElement(null)}>
                    <X className="h-4 w-4" />
                </Button>
            </div>

            <div className="p-4">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="w-full grid grid-cols-4">
                        <TabsTrigger value="layout" className="text-xs">Layout</TabsTrigger>
                        <TabsTrigger value="design" className="text-xs">Design</TabsTrigger>
                        <TabsTrigger value="animations" className="text-xs">Animate</TabsTrigger>
                        <TabsTrigger value="settings" className="text-xs">Settings</TabsTrigger>
                    </TabsList>

                    {/* Layout Tab */}
                    <TabsContent value="layout" className="space-y-6 mt-4">
                        <div className="space-y-3">
                            <Label className="text-sm font-semibold">Position</Label>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">X</label>
                                    <Input
                                        type="number"
                                        value={position.x}
                                        onChange={(e) => handlePositionChange('x', parseInt(e.target.value) || 0)}
                                        className="h-8"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Y</label>
                                    <Input
                                        type="number"
                                        value={position.y}
                                        onChange={(e) => handlePositionChange('y', parseInt(e.target.value) || 0)}
                                        className="h-8"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Label className="text-sm font-semibold">Size</Label>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Width</label>
                                    <Input
                                        type="number"
                                        value={Math.round(size.width)}
                                        onChange={(e) => handleSizeChange('width', parseInt(e.target.value) || 0)}
                                        className="h-8"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Height</label>
                                    <Input
                                        type="number"
                                        value={Math.round(size.height)}
                                        onChange={(e) => handleSizeChange('height', parseInt(e.target.value) || 0)}
                                        className="h-8"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Label className="text-sm font-semibold">Alignment</Label>
                            <div className="grid grid-cols-3 gap-2">
                                <Button variant="outline" size="sm" onClick={() => handleStyleChange('text-align', 'left')}>
                                    <AlignLeft className="w-4 h-4" />
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => handleStyleChange('text-align', 'center')}>
                                    <AlignCenter className="w-4 h-4" />
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => handleStyleChange('text-align', 'right')}>
                                    <AlignRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <Label className="text-sm font-semibold">Spacing</Label>
                            <div className="space-y-3">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>Margin</span>
                                        <span>0-100px</span>
                                    </div>
                                    <Slider
                                        defaultValue={[0]} max={100} step={1}
                                        onValueChange={(vals) => handleStyleChange('margin', `${vals[0]}px`)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>Padding</span>
                                        <span>0-100px</span>
                                    </div>
                                    <Slider
                                        defaultValue={[0]} max={100} step={1}
                                        onValueChange={(vals) => handleStyleChange('padding', `${vals[0]}px`)}
                                    />
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    {/* Design Tab */}
                    <TabsContent value="design" className="space-y-6 mt-4">
                        {isText && (
                            <div className="space-y-3">
                                <Label className="text-sm font-semibold">Typography</Label>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs text-muted-foreground">Color</label>
                                        <input
                                            type="color"
                                            className="w-full h-9 cursor-pointer rounded border"
                                            onChange={(e) => handleStyleChange('color', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs text-muted-foreground">Size (px)</label>
                                        <Input
                                            type="number"
                                            placeholder="16"
                                            className="h-9"
                                            onChange={(e) => handleStyleChange('font-size', `${e.target.value}px`)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Font Weight</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        <Button variant="outline" size="sm" onClick={() => handleStyleChange('font-weight', '400')}>Normal</Button>
                                        <Button variant="outline" size="sm" onClick={() => handleStyleChange('font-weight', '600')}>Semi</Button>
                                        <Button variant="outline" size="sm" onClick={() => handleStyleChange('font-weight', '700')}>Bold</Button>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="space-y-3">
                            <Label className="text-sm font-semibold">Background</Label>
                            <div className="space-y-1">
                                <label className="text-xs text-muted-foreground">Color</label>
                                <input
                                    type="color"
                                    className="w-full h-9 cursor-pointer rounded border"
                                    onChange={(e) => handleStyleChange('background-color', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Label className="text-sm font-semibold">Border</Label>
                            <div className="space-y-3">
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Width (px)</label>
                                    <Slider
                                        defaultValue={[0]} max={10} step={1}
                                        onValueChange={(vals) => handleStyleChange('border-width', `${vals[0]}px`)}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Radius (px)</label>
                                    <Slider
                                        defaultValue={[0]} max={50} step={1}
                                        onValueChange={(vals) => handleStyleChange('border-radius', `${vals[0]}px`)}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Color</label>
                                    <input
                                        type="color"
                                        className="w-full h-9 cursor-pointer rounded border"
                                        onChange={(e) => handleStyleChange('border-color', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Label className="text-sm font-semibold">Effects</Label>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>Opacity</span>
                                    <span>0-100%</span>
                                </div>
                                <Slider
                                    defaultValue={[100]} max={100} step={1}
                                    onValueChange={(vals) => handleStyleChange('opacity', `${vals[0] / 100}`)}
                                />
                            </div>
                        </div>
                    </TabsContent>

                    {/* Animations Tab */}
                    <TabsContent value="animations" className="space-y-6 mt-4">
                        <div className="space-y-3">
                            <Label className="text-sm font-semibold">Entrance Effects</Label>
                            <p className="text-xs text-muted-foreground">Choose how this element appears on the page</p>

                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    variant={animation === 'fade-in' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => applyAnimation('fade-in')}
                                    className="w-full"
                                >
                                    Fade In
                                </Button>
                                <Button
                                    variant={animation === 'slide-up' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => applyAnimation('slide-up')}
                                    className="w-full"
                                >
                                    Slide Up
                                </Button>
                                <Button
                                    variant={animation === 'slide-down' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => applyAnimation('slide-down')}
                                    className="w-full"
                                >
                                    Slide Down
                                </Button>
                                <Button
                                    variant={animation === 'slide-left' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => applyAnimation('slide-left')}
                                    className="w-full"
                                >
                                    Slide Left
                                </Button>
                                <Button
                                    variant={animation === 'slide-right' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => applyAnimation('slide-right')}
                                    className="w-full"
                                >
                                    Slide Right
                                </Button>
                                <Button
                                    variant={animation === 'bounce' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => applyAnimation('bounce')}
                                    className="w-full"
                                >
                                    Bounce
                                </Button>
                                <Button
                                    variant={animation === 'zoom-in' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => applyAnimation('zoom-in')}
                                    className="w-full"
                                >
                                    Zoom In
                                </Button>
                                <Button
                                    variant={animation === 'none' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => applyAnimation('none')}
                                    className="w-full"
                                >
                                    None
                                </Button>
                            </div>
                        </div>
                    </TabsContent>

                    {/* Settings Tab */}
                    <TabsContent value="settings" className="space-y-4 mt-4">
                        {isText && (
                            <div className="space-y-2">
                                <Label className="text-sm font-semibold">Content</Label>
                                <textarea
                                    className="w-full min-h-[100px] p-2 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                                    defaultValue={selectedElement.innerText}
                                    onChange={(e) => handleTextChange(e.target.value)}
                                />
                            </div>
                        )}

                        {isImage && (
                            <div className="space-y-2">
                                <Label className="text-sm font-semibold">Image Source</Label>
                                <Input
                                    defaultValue={(selectedElement as HTMLImageElement).src}
                                    onChange={(e) => {
                                        (selectedElement as HTMLImageElement).src = e.target.value;
                                        triggerRefreshOverlay();
                                    }}
                                />
                                <Button size="sm" className="w-full">Upload New Image</Button>
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label className="text-sm font-semibold">Link</Label>
                            <Input
                                placeholder="https://example.com"
                                defaultValue={selectedElement.getAttribute('href') || ''}
                                onChange={(e) => {
                                    if (selectedElement.tagName === 'A') {
                                        selectedElement.setAttribute('href', e.target.value);
                                    } else {
                                        selectedElement.style.cursor = 'pointer';
                                        selectedElement.onclick = () => window.open(e.target.value, '_blank');
                                    }
                                }}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-sm font-semibold">CSS Classes</Label>
                            <Input
                                placeholder="class-name another-class"
                                defaultValue={selectedElement.className}
                                onChange={(e) => {
                                    selectedElement.className = e.target.value;
                                    triggerRefreshOverlay();
                                }}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-sm font-semibold">Element ID</Label>
                            <Input
                                placeholder="unique-id"
                                defaultValue={selectedElement.id}
                                onChange={(e) => selectedElement.id = e.target.value}
                            />
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
};
