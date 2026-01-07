import { useState } from 'react';
import {
    Plus,
    LayoutGrid,
    FileText,
    Palette,
    Package,
    Image as ImageIcon,
    Layers as LayersIcon,
    X,
    CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ReadinessCheck } from './ReadinessCheck';

type PanelType = 'add-elements' | 'add-section' | 'pages' | 'design' | 'apps' | 'media' | 'layers' | 'readiness' | null;

interface SidebarIcon {
    id: PanelType;
    icon: any;
    label: string;
}

const sidebarIcons: SidebarIcon[] = [
    { id: 'add-elements', icon: Plus, label: 'Add Elements' },
    { id: 'add-section', icon: LayoutGrid, label: 'Add Section' },
    { id: 'pages', icon: FileText, label: 'Pages & Menu' },
    { id: 'design', icon: Palette, label: 'Site Design' },
    { id: 'apps', icon: Package, label: 'Add Apps' },
    { id: 'media', icon: ImageIcon, label: 'Media' },
    { id: 'layers', icon: LayersIcon, label: 'Layers' },
    { id: 'readiness', icon: CheckCircle2, label: 'Readiness Check' },
];

export const LeftSidebar = () => {
    const [activePanel, setActivePanel] = useState<PanelType>(null);

    const togglePanel = (panelId: PanelType) => {
        setActivePanel(activePanel === panelId ? null : panelId);
    };

    return (
        <div className="flex h-full">
            {/* Icon Bar */}
            <div className="w-12 bg-slate-900 flex flex-col items-center py-4 gap-2 border-r border-slate-800">
                {sidebarIcons.map((item) => {
                    const Icon = item.icon;
                    const isActive = activePanel === item.id;

                    return (
                        <button
                            key={item.id}
                            onClick={() => togglePanel(item.id)}
                            className={`
                w-10 h-10 rounded-lg flex items-center justify-center
                transition-all duration-200
                ${isActive
                                    ? 'bg-blue-600 text-white'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }
              `}
                            title={item.label}
                        >
                            <Icon className="w-5 h-5" />
                        </button>
                    );
                })}
            </div>

            {/* Expandable Panel */}
            {activePanel && (
                <div className="w-80 bg-white border-r border-slate-200 flex flex-col animate-in slide-in-from-left-10 duration-200">
                    {/* Panel Header */}
                    <div className="h-14 px-4 flex items-center justify-between border-b border-slate-200">
                        <h2 className="font-semibold text-sm">
                            {sidebarIcons.find(i => i.id === activePanel)?.label}
                        </h2>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setActivePanel(null)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Panel Content */}
                    <ScrollArea className="flex-1">
                        <div className="p-4">
                            {activePanel === 'add-elements' && <AddElementsPanel />}
                            {activePanel === 'add-section' && <AddSectionPanel />}
                            {activePanel === 'pages' && <PagesPanel />}
                            {activePanel === 'design' && <DesignPanel />}
                            {activePanel === 'apps' && <AppsPanel />}
                            {activePanel === 'media' && <MediaPanel />}
                            {activePanel === 'layers' && <LayersPanel />}
                            {activePanel === 'readiness' && <ReadinessPanel />}
                        </div>
                    </ScrollArea>
                </div>
            )}
        </div>
    );
};

// Add Elements Panel
const AddElementsPanel = () => {
    const elementCategories = [
        {
            name: 'Text',
            items: [
                { label: 'Heading', type: 'h1', preview: 'H1' },
                { label: 'Paragraph', type: 'p', preview: 'P' },
                { label: 'Title', type: 'h2', preview: 'H2' },
            ]
        },
        {
            name: 'Image',
            items: [
                { label: 'Single Image', type: 'img', preview: '🖼️' },
                { label: 'Gallery', type: 'gallery', preview: '🎨' },
            ]
        },
        {
            name: 'Button',
            items: [
                { label: 'Primary Button', type: 'button-primary', preview: 'BTN' },
                { label: 'Secondary Button', type: 'button-secondary', preview: 'BTN' },
            ]
        },
        {
            name: 'Layout',
            items: [
                { label: 'Container', type: 'div', preview: '□' },
                { label: 'Section', type: 'section', preview: '▭' },
            ]
        }
    ];

    const handleDragStart = (e: React.DragEvent, elementType: string) => {
        e.dataTransfer.setData('elementType', elementType);
        e.dataTransfer.effectAllowed = 'copy';
    };

    return (
        <div className="space-y-6">
            {elementCategories.map((category) => (
                <div key={category.name}>
                    <h3 className="text-xs font-semibold text-slate-500 uppercase mb-3">
                        {category.name}
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                        {category.items.map((item) => (
                            <div
                                key={item.type}
                                draggable
                                onDragStart={(e) => handleDragStart(e, item.type)}
                                className="
                  p-3 border-2 border-slate-200 rounded-lg
                  hover:border-blue-400 hover:bg-blue-50
                  cursor-move transition-all
                  flex flex-col items-center gap-2
                "
                            >
                                <div className="text-2xl font-bold text-slate-400">
                                    {item.preview}
                                </div>
                                <span className="text-xs font-medium text-center">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

// Add Section Panel
const AddSectionPanel = () => {
    const sections = [
        { name: 'Professional Section', description: 'Wix-style section with heading, subheading, and CTA', type: 'professional-section' },
        { name: 'Scrolling Marquee', description: 'Horizontal auto-scrolling text with infinite loop', type: 'marquee-section' },
        { name: 'Welcome', description: 'Hero section with heading and CTA', type: 'welcome' },
        { name: 'About', description: 'About section with image and text', type: 'about' },
        { name: 'Services', description: 'Services grid layout', type: 'services' },
        { name: 'Contact', description: 'Contact form section', type: 'contact' },
    ];

    const handleDragStart = (e: React.DragEvent, sectionType: string) => {
        e.dataTransfer.setData('sectionType', sectionType);
        e.dataTransfer.effectAllowed = 'copy';
    };

    return (
        <div className="space-y-3">
            {sections.map((section) => (
                <div
                    key={section.name}
                    draggable
                    onDragStart={(e) => handleDragStart(e, section.type)}
                    className="
            p-4 border-2 border-slate-200 rounded-lg
            hover:border-blue-400 hover:bg-blue-50
            cursor-move transition-all
          "
                >
                    <h4 className="font-semibold text-sm mb-1">{section.name}</h4>
                    <p className="text-xs text-slate-500">{section.description}</p>
                </div>
            ))}
        </div>
    );
};

// Pages Panel
const PagesPanel = () => {
    return (
        <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Add Page
            </Button>
            <div className="space-y-1 mt-4">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm font-medium">
                    Home
                </div>
                <div className="p-3 hover:bg-slate-50 rounded-lg text-sm cursor-pointer">
                    About
                </div>
                <div className="p-3 hover:bg-slate-50 rounded-lg text-sm cursor-pointer">
                    Contact
                </div>
            </div>
        </div>
    );
};

// Design Panel
const DesignPanel = () => {
    const colorThemes = [
        { name: 'Default', colors: ['#3B82F6', '#1E293B', '#F8FAFC'] },
        { name: 'Dark', colors: ['#1E293B', '#0F172A', '#334155'] },
        { name: 'Vibrant', colors: ['#EC4899', '#8B5CF6', '#F59E0B'] },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-sm font-semibold mb-3">Color Themes</h3>
                <div className="space-y-2">
                    {colorThemes.map((theme) => (
                        <div
                            key={theme.name}
                            className="
                p-3 border-2 border-slate-200 rounded-lg
                hover:border-blue-400 cursor-pointer
                flex items-center justify-between
              "
                        >
                            <span className="text-sm font-medium">{theme.name}</span>
                            <div className="flex gap-1">
                                {theme.colors.map((color, i) => (
                                    <div
                                        key={i}
                                        className="w-6 h-6 rounded-full border border-slate-300"
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Apps Panel
const AppsPanel = () => {
    return (
        <div className="text-center py-8 text-slate-500 text-sm">
            App marketplace coming soon
        </div>
    );
};

// Media Panel
const MediaPanel = () => {
    return (
        <div className="space-y-3">
            <Button variant="outline" className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Upload Media
            </Button>
            <div className="text-sm text-slate-500 text-center py-4">
                No media uploaded yet
            </div>
        </div>
    );
};

// Layers Panel
const LayersPanel = () => {
    return (
        <div className="space-y-2">
            <div className="text-xs text-slate-500 mb-3">
                Page Structure
            </div>
            <div className="space-y-1">
                <div className="pl-0">
                    <div className="p-2 hover:bg-slate-100 rounded text-sm cursor-pointer">
                        📄 Page
                    </div>
                    <div className="pl-4">
                        <div className="p-2 hover:bg-slate-100 rounded text-sm cursor-pointer">
                            📦 Section: Header
                        </div>
                        <div className="p-2 hover:bg-slate-100 rounded text-sm cursor-pointer">
                            📦 Section: Welcome
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Readiness Panel (Feature 2)
const ReadinessPanel = () => {
    return (
        <div className="space-y-4">
            <div>
                <h3 className="text-sm font-semibold mb-1">Live Readiness</h3>
                <p className="text-xs text-slate-500 mb-4">
                    Checks to ensure your portfolio is professional and ready for recruiters.
                </p>
                <div className="bg-slate-50 rounded-lg border border-slate-100 p-2">
                    <ReadinessCheck />
                </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
                <h4 className="text-xs font-semibold text-slate-500 mb-2 uppercase">Pro Tips</h4>
                <div className="space-y-2 text-xs text-slate-600">
                    <p>• Keep headlines under 10 words for impact.</p>
                    <p>• Use "Recruiter View" to see what matters most.</p>
                    <p>• Aim for at least 3 strong projects.</p>
                </div>
            </div>
        </div>
    );
};
