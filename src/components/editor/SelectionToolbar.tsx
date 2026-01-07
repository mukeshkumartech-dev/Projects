import { useEditor } from './EditorContext';
import { Button } from '@/components/ui/button';
import { Type, Image, Trash2, Link as LinkIcon, Edit, Move, Paintbrush, LayoutGrid, Sparkles, Settings } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useState, useEffect } from 'react';

export const SelectionToolbar = () => {
    const { selectedElement, setSelectedElement, triggerRefreshOverlay, iframeRef, pushHistory } = useEditor();
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
    const [showLinkInput, setShowLinkInput] = useState(false);
    const [linkUrl, setLinkUrl] = useState('');

    useEffect(() => {
        if (!selectedElement || !iframeRef?.current) return;

        const updatePosition = () => {
            const iframe = iframeRef.current!;
            const iframeRect = iframe.getBoundingClientRect();
            const elRect = selectedElement.getBoundingClientRect();

            setPosition({
                top: iframeRect.top + elRect.top - 50,
                left: iframeRect.left + elRect.left
            });
        };

        updatePosition();
        window.addEventListener('scroll', updatePosition, true);
        window.addEventListener('resize', updatePosition);
        iframeRef.current.contentWindow?.addEventListener('scroll', updatePosition);

        return () => {
            window.removeEventListener('scroll', updatePosition, true);
            window.removeEventListener('resize', updatePosition);
            iframeRef.current?.contentWindow?.removeEventListener('scroll', updatePosition);
        }
    }, [selectedElement, iframeRef]);

    const handleEditText = () => {
        if (!selectedElement) return;
        selectedElement.contentEditable = "true";
        selectedElement.focus();
        triggerRefreshOverlay();
    };

    const handleChangeImage = () => {
        if (!selectedElement || selectedElement.tagName !== 'IMG') return;
        const newSrc = prompt('Enter new image URL:', (selectedElement as HTMLImageElement).src);
        if (newSrc) {
            (selectedElement as HTMLImageElement).src = newSrc;
            pushHistory();
            triggerRefreshOverlay();
        }
    };

    const handleOpenDesignTab = () => {
        // Trigger opening the Design tab in Property Panel
        const event = new CustomEvent('openPropertyTab', { detail: 'design' });
        window.dispatchEvent(event);
    };

    const handleOpenLayoutTab = () => {
        // Trigger opening the Layout tab in Property Panel
        const event = new CustomEvent('openPropertyTab', { detail: 'layout' });
        window.dispatchEvent(event);
    };

    const handleOpenAnimateTab = () => {
        // Trigger opening the Animate tab in Property Panel
        const event = new CustomEvent('openPropertyTab', { detail: 'animations' });
        window.dispatchEvent(event);
    };

    const handleOpenSettingsTab = () => {
        // Trigger opening the Settings tab in Property Panel
        const event = new CustomEvent('openPropertyTab', { detail: 'settings' });
        window.dispatchEvent(event);
    };

    const handleAddLink = () => {
        if (!selectedElement) return;
        const currentHref = selectedElement.getAttribute('href') || '';
        const newHref = prompt('Enter link URL:', currentHref);
        if (newHref !== null) {
            if (selectedElement.tagName === 'A') {
                selectedElement.setAttribute('href', newHref);
            } else {
                selectedElement.style.cursor = 'pointer';
                selectedElement.setAttribute('data-link', newHref);
                selectedElement.addEventListener('click', (e) => {
                    e.preventDefault();
                    window.open(newHref, '_blank');
                });
            }
            pushHistory();
            triggerRefreshOverlay();
        }
    };

    const handleDelete = () => {
        if (!selectedElement) return;
        selectedElement.remove();
        setSelectedElement(null);
        pushHistory();
        triggerRefreshOverlay();
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setDragOffset({
            x: e.clientX - position.left,
            y: e.clientY - position.top
        });
    };

    useEffect(() => {
        if (!isDragging) return;

        const handleMouseMove = (e: MouseEvent) => {
            setPosition({
                left: e.clientX - dragOffset.x,
                top: e.clientY - dragOffset.y
            });
        };

        const handleMouseUp = () => {
            setIsDragging(false);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, dragOffset]);

    if (!selectedElement) return null;

    const isText = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SPAN', 'DIV', 'LI', 'A'].includes(selectedElement.tagName);
    const isImage = selectedElement.tagName === 'IMG';

    return createPortal(
        <div
            className="fixed z-[10000] bg-white rounded-lg shadow-xl border border-slate-200 p-1 flex gap-1 animate-in fade-in zoom-in-95 duration-200"
            style={{
                top: Math.max(10, position.top),
                left: Math.max(10, position.left),
                cursor: isDragging ? 'grabbing' : 'default'
            }}
        >
            <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-xs cursor-grab active:cursor-grabbing"
                title="Drag to move toolbar"
                onMouseDown={handleMouseDown}
            >
                <Move className="w-3 h-3 mr-1" />
                Move
            </Button>

            <div className="w-px h-8 bg-slate-200" />

            {isText && (
                <Button variant="ghost" size="sm" onClick={handleEditText} className="h-8 px-2 text-xs" title="Edit text content">
                    <Type className="w-3 h-3 mr-1" />
                    Edit Text
                </Button>
            )}
            {isImage && (
                <Button variant="ghost" size="sm" onClick={handleChangeImage} className="h-8 px-2 text-xs" title="Change image">
                    <Image className="w-3 h-3 mr-1" />
                    Change
                </Button>
            )}

            <Button variant="ghost" size="sm" onClick={handleOpenDesignTab} className="h-8 px-2 text-xs" title="Design settings">
                <Paintbrush className="w-3 h-3 mr-1" />
                Design
            </Button>

            <Button variant="ghost" size="sm" onClick={handleOpenLayoutTab} className="h-8 px-2 text-xs" title="Layout settings">
                <LayoutGrid className="w-3 h-3 mr-1" />
                Layout
            </Button>

            <Button variant="ghost" size="sm" onClick={handleOpenAnimateTab} className="h-8 px-2 text-xs" title="Animation settings">
                <Sparkles className="w-3 h-3 mr-1" />
                Animate
            </Button>

            <div className="w-px h-8 bg-slate-200" />

            <Button variant="ghost" size="sm" onClick={handleAddLink} className="h-8 px-2 text-xs" title="Add link">
                <LinkIcon className="w-3 h-3 mr-1" />
                Link
            </Button>

            <Button variant="ghost" size="sm" onClick={handleOpenSettingsTab} className="h-8 px-2 text-xs" title="Element settings">
                <Settings className="w-3 h-3" />
            </Button>

            <div className="w-px h-8 bg-slate-200" />

            <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-xs text-red-500 hover:text-red-600 hover:bg-red-50"
                onClick={handleDelete}
                title="Delete element"
            >
                <Trash2 className="w-3 h-3 mr-1" />
                Delete
            </Button>
        </div>,
        document.body
    );
};
