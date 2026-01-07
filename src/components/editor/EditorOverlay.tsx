import { useEffect, useState } from 'react';
import { useEditor } from './EditorContext';
import { createPortal } from 'react-dom';

type ResizeHandle = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';

export const EditorOverlay = () => {
    const { selectedElement, hoveredElement, iframeRef, refreshOverlay, triggerRefreshOverlay, pushHistory } = useEditor();
    const [hoverRect, setHoverRect] = useState<DOMRect | null>(null);
    const [selectRect, setSelectRect] = useState<DOMRect | null>(null);
    const [elementLabel, setElementLabel] = useState<string>('');
    const [isResizing, setIsResizing] = useState(false);
    const [resizeHandle, setResizeHandle] = useState<ResizeHandle | null>(null);
    const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0, left: 0, top: 0 });

    const getRect = (el: HTMLElement | null) => {
        if (!el || !iframeRef?.current) return null;
        const iframe = iframeRef.current;
        const iframeRect = iframe.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();

        return {
            top: iframeRect.top + elRect.top,
            left: iframeRect.left + elRect.left,
            width: elRect.width,
            height: elRect.height,
            right: iframeRect.left + elRect.right,
            bottom: iframeRect.top + elRect.bottom,
        } as DOMRect;
    };

    const getElementLabel = (el: HTMLElement | null): string => {
        if (!el) return '';

        const tagName = el.tagName.toLowerCase();

        if (el.classList.contains('button') || tagName === 'button') return 'Button';
        if (tagName === 'img') return 'Image';
        if (tagName === 'section') return 'Section';
        if (tagName === 'header') return 'Header';
        if (tagName === 'footer') return 'Footer';
        if (tagName === 'nav') return 'Navigation';
        if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tagName)) return 'Heading';
        if (tagName === 'p') return 'Text';
        if (tagName === 'a') return 'Link';
        if (tagName === 'div') return 'Container';
        if (tagName === 'span') return 'Text';

        return tagName.charAt(0).toUpperCase() + tagName.slice(1);
    };

    const handleResizeStart = (e: React.MouseEvent, handle: ResizeHandle) => {
        e.preventDefault();
        e.stopPropagation();

        if (!selectedElement) return;

        const rect = selectedElement.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(selectedElement);

        setIsResizing(true);
        setResizeHandle(handle);
        setResizeStart({
            x: e.clientX,
            y: e.clientY,
            width: rect.width,
            height: rect.height,
            left: parseInt(computedStyle.left) || rect.left,
            top: parseInt(computedStyle.top) || rect.top
        });
    };

    useEffect(() => {
        if (!isResizing || !selectedElement || !resizeHandle) return;

        const handleMouseMove = (e: MouseEvent) => {
            const deltaX = e.clientX - resizeStart.x;
            const deltaY = e.clientY - resizeStart.y;

            let newWidth = resizeStart.width;
            let newHeight = resizeStart.height;
            let newLeft = resizeStart.left;
            let newTop = resizeStart.top;

            // Calculate new dimensions based on handle
            switch (resizeHandle) {
                case 'nw':
                    newWidth = resizeStart.width - deltaX;
                    newHeight = resizeStart.height - deltaY;
                    newLeft = resizeStart.left + deltaX;
                    newTop = resizeStart.top + deltaY;
                    break;
                case 'n':
                    newHeight = resizeStart.height - deltaY;
                    newTop = resizeStart.top + deltaY;
                    break;
                case 'ne':
                    newWidth = resizeStart.width + deltaX;
                    newHeight = resizeStart.height - deltaY;
                    newTop = resizeStart.top + deltaY;
                    break;
                case 'e':
                    newWidth = resizeStart.width + deltaX;
                    break;
                case 'se':
                    newWidth = resizeStart.width + deltaX;
                    newHeight = resizeStart.height + deltaY;
                    break;
                case 's':
                    newHeight = resizeStart.height + deltaY;
                    break;
                case 'sw':
                    newWidth = resizeStart.width - deltaX;
                    newHeight = resizeStart.height + deltaY;
                    newLeft = resizeStart.left + deltaX;
                    break;
                case 'w':
                    newWidth = resizeStart.width - deltaX;
                    newLeft = resizeStart.left + deltaX;
                    break;
            }

            // Apply minimum size constraints
            newWidth = Math.max(20, newWidth);
            newHeight = Math.max(20, newHeight);

            // Apply styles
            selectedElement.style.width = `${newWidth}px`;
            selectedElement.style.height = `${newHeight}px`;

            if (['nw', 'n', 'ne', 'sw', 'w'].includes(resizeHandle)) {
                selectedElement.style.position = 'absolute';
                selectedElement.style.left = `${newLeft}px`;
            }

            if (['nw', 'n', 'ne'].includes(resizeHandle)) {
                selectedElement.style.top = `${newTop}px`;
            }

            triggerRefreshOverlay();
        };

        const handleMouseUp = () => {
            setIsResizing(false);
            setResizeHandle(null);
            pushHistory();
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing, resizeHandle, resizeStart, selectedElement]);

    useEffect(() => {
        if (!iframeRef?.current) return;

        const updateRects = () => {
            setHoverRect(getRect(hoveredElement));
            setSelectRect(getRect(selectedElement));
            setElementLabel(getElementLabel(selectedElement));
        };

        updateRects();

        window.addEventListener('scroll', updateRects, true);
        window.addEventListener('resize', updateRects);

        const iframeWin = iframeRef.current.contentWindow;
        if (iframeWin) {
            iframeWin.addEventListener('scroll', updateRects);
        }

        return () => {
            window.removeEventListener('scroll', updateRects, true);
            window.removeEventListener('resize', updateRects);
            if (iframeWin) {
                iframeWin.removeEventListener('scroll', updateRects);
            }
        };
    }, [selectedElement, hoveredElement, iframeRef, refreshOverlay]);

    const shouldDrawHover = hoverRect && (!selectedElement || hoveredElement !== selectedElement);

    const ResizeHandleComponent = ({ handle, cursor }: { handle: ResizeHandle; cursor: string }) => (
        <div
            className="absolute w-3 h-3 bg-white border-2 border-blue-600 rounded-full hover:scale-125 transition-transform"
            style={{
                cursor,
                ...(handle === 'nw' && { top: -4, left: -4 }),
                ...(handle === 'n' && { top: -4, left: '50%', transform: 'translateX(-50%)' }),
                ...(handle === 'ne' && { top: -4, right: -4 }),
                ...(handle === 'e' && { top: '50%', right: -4, transform: 'translateY(-50%)' }),
                ...(handle === 'se' && { bottom: -4, right: -4 }),
                ...(handle === 's' && { bottom: -4, left: '50%', transform: 'translateX(-50%)' }),
                ...(handle === 'sw' && { bottom: -4, left: -4 }),
                ...(handle === 'w' && { top: '50%', left: -4, transform: 'translateY(-50%)' }),
            }}
            onMouseDown={(e) => handleResizeStart(e, handle)}
        />
    );

    return createPortal(
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
            {/* Hover Effect */}
            {shouldDrawHover && (
                <div
                    className="absolute border-2 border-blue-400 border-dashed pointer-events-none transition-all duration-75 ease-out"
                    style={{
                        top: hoverRect?.top,
                        left: hoverRect?.left,
                        width: hoverRect?.width,
                        height: hoverRect?.height,
                    }}
                >
                    <div className="absolute -top-5 left-0 bg-blue-400 text-white text-[10px] px-1.5 py-0.5 rounded-sm font-medium">
                        {getElementLabel(hoveredElement)}
                    </div>
                </div>
            )}

            {/* Selection Effect */}
            {selectRect && (
                <div
                    className="absolute border-2 border-blue-600 transition-all duration-100 ease-out"
                    style={{
                        top: selectRect.top,
                        left: selectRect.left,
                        width: selectRect.width,
                        height: selectRect.height,
                        pointerEvents: 'auto'
                    }}
                >
                    {/* Element Label */}
                    <div className="absolute -top-6 left-0 bg-blue-600 text-white text-[10px] px-2 py-1 rounded-sm font-semibold shadow-sm pointer-events-none">
                        {elementLabel}
                    </div>

                    {/* 8 Resize Handles */}
                    <ResizeHandleComponent handle="nw" cursor="nw-resize" />
                    <ResizeHandleComponent handle="n" cursor="n-resize" />
                    <ResizeHandleComponent handle="ne" cursor="ne-resize" />
                    <ResizeHandleComponent handle="e" cursor="e-resize" />
                    <ResizeHandleComponent handle="se" cursor="se-resize" />
                    <ResizeHandleComponent handle="s" cursor="s-resize" />
                    <ResizeHandleComponent handle="sw" cursor="sw-resize" />
                    <ResizeHandleComponent handle="w" cursor="w-resize" />
                </div>
            )}
        </div>,
        document.body
    );
};
