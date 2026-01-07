import React, { createContext, useContext, useState, ReactNode } from 'react';
import { RefObject, useRef } from 'react';

// Defining minimal ResumeData interface here to unblock build
export interface ResumeData {
    personalInfo: {
        fullName: string;
        title: string;
        email: string;
        summary?: string;
    };
    projects: any[];
    experience: any[];
    education: any[];
    skills: string[];
}

export type PerceptionMode = 'standard' | 'recruiter' | 'client' | 'peer';

interface EditorContextType {
    // Editor Refs
    iframeRef: RefObject<HTMLIFrameElement>;

    // Selection
    selectedElement: HTMLElement | null;
    setSelectedElement: (el: HTMLElement | null) => void;

    // Resume Data
    resumeData: ResumeData | null;
    setResumeData: (data: ResumeData) => void;
    isLoading: boolean;

    // Feature 1: Profile Perception Mode
    perceptionMode: PerceptionMode;
    setPerceptionMode: (mode: PerceptionMode) => void;

    // Feature 6: Focus Mode
    isFocusMode: boolean;
    setIsFocusMode: (isFocus: boolean) => void;

    // Active Section for Editing
    activeSectionId: string | null;
    setActiveSectionId: (id: string | null) => void;

    // Actions
    undo: () => void;
    redo: () => void;
    canUndo: boolean;
    canRedo: boolean;
    // Hover State
    hoveredElement: HTMLElement | null;
    setHoveredElement: (el: HTMLElement | null) => void;

    // Refresh Overlay
    triggerRefreshOverlay: () => void;

    // Dragging
    isDragging: boolean;
    setIsDragging: (dragging: boolean) => void;
    draggedElement: HTMLElement | null;
    setDraggedElement: (el: HTMLElement | null) => void;

    // History
    pushHistory: () => void;

    // Ref Setter (if needed, but usually we just use the ref directly)
    setIframeRef: (ref: RefObject<HTMLIFrameElement>) => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export function EditorProvider({ children }: { children: ReactNode }) {
    const iframeRefImpl = useRef<HTMLIFrameElement>(null);
    const [selectedElement, setSelectedElement] = useState<HTMLElement | null>(null);
    const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(null);
    const [resumeData, setResumeData] = useState<ResumeData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [perceptionMode, setPerceptionMode] = useState<PerceptionMode>('standard');
    const [isFocusMode, setIsFocusMode] = useState(false);
    const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [draggedElement, setDraggedElement] = useState<HTMLElement | null>(null);
    // Force update for overlay refresh
    const [_, setTick] = useState(0);

    const triggerRefreshOverlay = () => setTick(t => t + 1);

    // Mock History
    const pushHistory = () => console.log('History Pushed');
    const setIframeRef = (ref: RefObject<HTMLIFrameElement>) => {
        // In a real app we might sync this, but for now just log or ignore if we use the local ref in context
    };

    // Mock Undo/Redo for now (or implement if existing logic supports it)
    const undo = () => console.log('Undo');
    const redo = () => console.log('Redo');

    return (
        <EditorContext.Provider value={{
            iframeRef: iframeRefImpl,
            setIframeRef,
            selectedElement,
            setSelectedElement,
            hoveredElement,
            setHoveredElement,
            resumeData,
            setResumeData,
            isLoading,
            perceptionMode,
            setPerceptionMode,
            isFocusMode,
            setIsFocusMode,
            activeSectionId,
            setActiveSectionId,
            isDragging,
            setIsDragging,
            draggedElement,
            setDraggedElement,
            triggerRefreshOverlay,
            pushHistory,
            undo,
            redo,
            canUndo: false,
            canRedo: false
        }}>
            {children}
        </EditorContext.Provider>
    );
}

export function useEditor() {
    const context = useContext(EditorContext);
    if (context === undefined) {
        throw new Error('useEditor must be used within an EditorProvider');
    }
    return context;
}
