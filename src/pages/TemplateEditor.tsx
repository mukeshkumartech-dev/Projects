/**
 * Template Editor Page
 * Visual WYSIWYG editor for generic HTML templates
 */

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Save,
  Share2,
  ArrowLeft,
  Loader2,
  Smartphone,
  Monitor,
  Undo,
  Redo,
  PanelRight
} from 'lucide-react';
import { templates, PortfolioTemplate } from '@/data/templates';
import { savePortfolio, updatePortfolio, getPortfolioById } from '@/lib/portfolio-storage';
import { addHistoryItem } from '@/lib/history-storage';
import { toast } from 'sonner';

// New Editor Components
import { EditorProvider, useEditor } from '@/components/editor/EditorContext';
import { EditorCanvas } from '@/components/editor/EditorCanvas';
import { EditorOverlay } from '@/components/editor/EditorOverlay';
import { SelectionToolbar } from '@/components/editor/SelectionToolbar';
import { PropertyPanel } from '@/components/editor/PropertyPanel';
import { LeftSidebar } from '@/components/editor/LeftSidebar';
import { TopToolbar } from '@/components/editor/TopToolbar';

// Inner component to consume context
const TemplateEditorContent = ({
  portfolioId,
  templateId,
  template,
  setTemplate,
  portfolioName,
  setPortfolioName,
  viewMode,
  setViewMode,
  navigate
}: any) => {
  const {
    setResumeData,
    iframeRef,
    resumeData
  } = useEditor();

  const [initialHtml, setInitialHtml] = useState<string>('');
  const [showPanel, setShowPanel] = useState(true);

  // Load Data Effect
  useEffect(() => {
    const load = async () => {
      try {
        if (portfolioId) {
          const saved = await getPortfolioById(portfolioId);
          if (saved) {
            setInitialHtml(saved.htmlContent);
            setPortfolioName(saved.name);
            const tmpl = templates.find(t => t.id === saved.templateId);
            setTemplate(tmpl || null);
            // Mock loading resume data from saved content or parser
            if (!resumeData) {
              setResumeData({
                personalInfo: { fullName: 'User', title: 'Professional', email: 'user@example.com', summary: 'Experienced professional...' },
                projects: [1, 2, 3], // Mock for readiness check
                experience: [],
                education: [],
                skills: ['React', 'TypeScript', 'Design']
              });
            }
          }
        } else if (templateId) {
          const tmpl = templates.find(t => t.id === parseInt(templateId));
          setTemplate(tmpl || null);
          if (tmpl) {
            setPortfolioName(`${tmpl.name} Portfolio`);
            const res = await fetch(tmpl.templatePath);
            let html = await res.text();
            const basePath = tmpl.templatePath.substring(0, tmpl.templatePath.lastIndexOf('/') + 1);
            html = html.replace(/(src|href)="([^"]*)"/g, (match, attr, url) => {
              if (url.startsWith('http') || url.startsWith('//') || url.startsWith('data:') || url.startsWith('#')) return match;
              const cleanUrl = url.startsWith('./') ? url.slice(2) : url;
              return `${attr}="${basePath}${cleanUrl}"`;
            });
            setInitialHtml(html);
            // Mock default data
            setResumeData({
              personalInfo: { fullName: 'New User', title: 'Title', email: '', summary: '' },
              projects: [],
              experience: [],
              education: [],
              skills: []
            });
          }
        }
      } catch (e) {
        console.error(e);
        toast.error("Failed to load template");
      }
    };
    load();
  }, [portfolioId, templateId, setResumeData]);

  const handleSaveData = async () => {
    if (!iframeRef?.current?.contentDocument || !template) return;
    const doc = iframeRef.current.contentDocument;
    const htmlContent = doc.documentElement.outerHTML;

    if (portfolioId) {
      await updatePortfolio(portfolioId, {
        name: portfolioName,
        htmlContent
      });
      await addHistoryItem("Updated portfolio", "edit", portfolioName);
      toast.success('Saved!');
    } else {
      const saved = await savePortfolio({
        templateId: template.id,
        templateName: template.name,
        name: portfolioName,
        htmlContent,
        previewImage: template.previewImage || '',
        style: template.style
      });
      await addHistoryItem("Created new portfolio", "create", portfolioName);
      toast.success('Saved!');
      navigate(`/editor/portfolio/${saved.id}`);
    }
  };

  const handlePreview = () => {
    window.open('/preview', '_blank');
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden">
      {/* Top Toolbar */}
      <TopToolbar
        portfolioName={portfolioName}
        onSave={handleSaveData}
        onPreview={handlePreview}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <LeftSidebar />

        {/* Canvas Area */}
        <div className="flex-1 overflow-hidden relative flex flex-col items-center bg-slate-100">
          <div className="flex-1 w-full flex items-center justify-center p-8 overflow-auto editor-canvas-container">
            <div
              className={`bg-white transition-all duration-300 shadow-2xl ${viewMode === 'mobile'
                ? 'w-[375px] h-[667px] min-h-[667px] rounded-3xl border-8 border-slate-900 overflow-hidden'
                : 'w-full h-full rounded-sm'
                }`}
            >
              <EditorCanvas
                initialHtml={initialHtml}
                department={template?.department || 'IT'}
              />
            </div>
          </div>

          {/* Editor Overlays */}
          <EditorOverlay />
          <SelectionToolbar />
        </div>

        {/* Property Panel */}
        {showPanel && (
          <div className="w-80 flex-shrink-0 z-40 h-full relative">
            <PropertyPanel />
          </div>
        )}
      </div>
    </div>
  );
};

const TemplateEditor = () => {
  const { templateId, portfolioId } = useParams();
  const navigate = useNavigate();
  const [template, setTemplate] = useState<PortfolioTemplate | null>(null);
  const [portfolioName, setPortfolioName] = useState('My Portfolio');
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <EditorProvider>
      <TemplateEditorContent
        portfolioId={portfolioId}
        templateId={templateId}
        template={template}
        setTemplate={setTemplate}
        portfolioName={portfolioName}
        setPortfolioName={setPortfolioName}
        viewMode={viewMode}
        setViewMode={setViewMode}
        navigate={navigate}
      />
    </EditorProvider>
  );
};

export default TemplateEditor;

