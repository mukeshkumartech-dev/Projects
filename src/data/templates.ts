/**
 * Template Data - No-Code Builder System
 * 20 Templates across 4 categories with fixed roles (A-E)
 * Each template has unique section order and distinct layout type
 */

export type TemplateRole = 'A' | 'B' | 'C' | 'D' | 'E';
export type TemplateLayout = 'vertical' | 'sidebar' | 'timeline' | 'grid' | 'landing';
export type AnimationStyle = 'fade' | 'slide' | 'scroll-reveal' | 'hover' | 'hero';

export interface PortfolioTemplate {
  id: number;
  name: string;
  department: 'IT' | 'MECH' | 'CIVIL' | 'BUSINESS';
  category: string;
  role: TemplateRole; // A, B, C, D, or E
  layoutType: TemplateLayout;
  sectionOrder: string[]; // Unique section order for each template
  animationStyle: AnimationStyle;
  color: string;
  rating: number;
  uses: number;
  description: string;
  templatePath: string;
  previewImage: string;
  isAITemplate?: boolean;
  style: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
    layout: 'modern' | 'classic' | 'minimal' | 'bold' | 'creative';
  };
  // Content Toggle Logic
  viewpoint?: 'recruiter' | 'skill_depth' | 'journey' | 'proof' | 'brand';
  contentToggle?: {
    enabled: boolean;
    question: string;  // The question this template answers
    priority: string[];  // Content priority
  };
}

export interface SavedPortfolio {
  id: string;
  templateId: number;
  templateName: string;
  previewImage: string;
  name: string;
  createdAt: string;
  updatedAt?: string;
  htmlContent: string;
  style: PortfolioTemplate['style'];
  shareLink: string;
  isPublic: boolean;
  views: number;
  visitors: number;
}

export const categories = ['All', 'IT', 'MECH', 'CIVIL', 'BUSINESS'];

// 20 Professional Portfolio Templates with No-Code Builder Structure
export const templates: PortfolioTemplate[] = [
  // ═══════════════════════════════════════════════════════════════
  // IT / SOFTWARE CATEGORY (5 Templates: A, B, C, D, E)
  // ═══════════════════════════════════════════════════════════════

  {
    id: 1,
    name: 'CodeCraft',
    department: 'IT',
    category: 'Software Engineer / Web Dev',
    role: 'A',
    layoutType: 'vertical',
    sectionOrder: ['Profile', 'Skills', 'Projects', 'Experience', 'Contact'],
    animationStyle: 'fade',
    color: 'from-slate-700 to-slate-900',
    rating: 5.0,
    uses: 0,
    description: 'Classic professional layout. Vertical resume-style with minimal fade animations. Recruiter-friendly and clean.',
    templatePath: '/templates/Hudson/index.html',
    previewImage: '/templates/previews/codecraft_preview_1767785402037.png',
    isAITemplate: true,
    style: { primaryColor: '#334155', secondaryColor: '#1E293B', fontFamily: 'Mono', layout: 'minimal' },
  },
  {
    id: 2,
    name: 'StackFlow',
    department: 'IT',
    category: 'Full Stack Developer',
    role: 'B',
    layoutType: 'sidebar',
    sectionOrder: ['Skills (Sidebar)', 'Projects', 'Experience', 'Contact'],
    animationStyle: 'slide',
    color: 'from-blue-600 to-indigo-600',
    rating: 5.0,
    uses: 0,
    description: 'Split-screen layout with fixed skills sidebar. Content scrolls independently with smooth slide-in animations.',
    templatePath: '/templates/Hudson/index.html',
    previewImage: '/templates/previews/stackflow_preview_1767785420069.png',
    isAITemplate: true,
    style: { primaryColor: '#2563EB', secondaryColor: '#4F46E5', fontFamily: 'Inter', layout: 'modern' },
  },
  {
    id: 3,
    name: 'DevTimeline',
    department: 'IT',
    category: 'Experienced Engineer',
    role: 'C',
    layoutType: 'timeline',
    sectionOrder: ['Journey', 'Career Milestones', 'Projects', 'Skills', 'Contact'],
    animationStyle: 'scroll-reveal',
    color: 'from-gray-600 to-gray-800',
    rating: 5.0,
    uses: 0,
    description: 'Timeline-based career progression. Scroll-triggered reveal animations with line-draw effects.',
    templatePath: '/templates/Hudson/index.html',
    previewImage: '/templates/previews/devtimeline_preview_1767785441355.png',
    isAITemplate: true,
    style: { primaryColor: '#4B5563', secondaryColor: '#1F2937', fontFamily: 'Roboto', layout: 'classic' },
  },
  {
    id: 4,
    name: 'ProjectHub',
    department: 'IT',
    category: 'Product / Startup Dev',
    role: 'D',
    layoutType: 'grid',
    sectionOrder: ['Projects Grid', 'Highlights', 'Skills', 'Profile', 'Contact'],
    animationStyle: 'hover',
    color: 'from-emerald-500 to-teal-600',
    rating: 5.0,
    uses: 0,
    description: 'Project-first grid layout. Card-heavy design with hover micro-interactions only.',
    templatePath: '/templates/Hudson/index.html',
    previewImage: '/templates/previews/projecthub_preview_1767785459471.png',
    isAITemplate: true,
    style: { primaryColor: '#10B981', secondaryColor: '#0D9488', fontFamily: 'Inter', layout: 'modern' },
  },
  {
    id: 5,
    name: 'TechBrand',
    department: 'IT',
    category: 'Personal Brand Dev / Creator',
    role: 'E',
    layoutType: 'landing',
    sectionOrder: ['Hero Statement', 'Value Proposition', 'Featured Work', 'Skills', 'CTA'],
    animationStyle: 'hero',
    color: 'from-purple-600 to-pink-600',
    rating: 5.0,
    uses: 0,
    description: 'Hero-led landing page structure. Bold typography with expressive hero animation (controlled).',
    templatePath: '/templates/Hudson/index.html',
    previewImage: '/templates/previews/techbrand_preview_1767785478790.png',
    isAITemplate: true,
    style: { primaryColor: '#9333EA', secondaryColor: '#DB2777', fontFamily: 'Poppins', layout: 'bold' },
  },

  // ═══════════════════════════════════════════════════════════════
  // MECHANICAL CATEGORY (5 Templates: A, B, C, D, E)
  // ═══════════════════════════════════════════════════════════════

  {
    id: 6,
    name: 'MechCore',
    department: 'MECH',
    category: 'Mechanical Engineer',
    role: 'A',
    layoutType: 'vertical',
    sectionOrder: ['Summary', 'Skills', 'Projects', 'Experience', 'Certifications'],
    animationStyle: 'fade',
    color: 'from-orange-600 to-red-600',
    rating: 5.0,
    uses: 0,
    description: 'Classic professional layout. Structured vertical blocks with minimal fade animations. Engineers prefer clarity.',
    templatePath: '/templates/mark/index.html',
    previewImage: '/templates/previews/mechcore_preview_1767785517197.png',
    isAITemplate: true,
    style: { primaryColor: '#EA580C', secondaryColor: '#DC2626', fontFamily: 'Roboto', layout: 'classic' },
  },
  {
    id: 7,
    name: 'DesignForge',
    department: 'MECH',
    category: 'CAD / Design Engineer',
    role: 'B',
    layoutType: 'sidebar',
    sectionOrder: ['Tools (Sidebar)', 'Project Gallery', 'Details', 'Contact'],
    animationStyle: 'slide',
    color: 'from-amber-600 to-orange-600',
    rating: 5.0,
    uses: 0,
    description: 'Split-screen with tools sidebar. Grid-based project gallery with smooth slide animations.',
    templatePath: '/templates/mark/index.html',
    previewImage: '/templates/previews/designforge_preview_1767785535177.png',
    isAITemplate: true,
    style: { primaryColor: '#D97706', secondaryColor: '#EA580C', fontFamily: 'Inter', layout: 'modern' },
  },
  {
    id: 8,
    name: 'Manufacto',
    department: 'MECH',
    category: 'Production / Manufacturing',
    role: 'C',
    layoutType: 'timeline',
    sectionOrder: ['Experience', 'Process Flow', 'Achievements', 'Skills', 'Contact'],
    animationStyle: 'scroll-reveal',
    color: 'from-stone-600 to-zinc-700',
    rating: 5.0,
    uses: 0,
    description: 'Timeline-based process flow. Industrial aesthetic with scroll-reveal animations.',
    templatePath: '/templates/mark/index.html',
    previewImage: '/templates/previews/manufacto_preview_1767785555943.png',
    isAITemplate: true,
    style: { primaryColor: '#57534E', secondaryColor: '#3F3F46', fontFamily: 'Roboto', layout: 'classic' },
  },
  {
    id: 9,
    name: 'AutoMech',
    department: 'MECH',
    category: 'Automotive Engineer',
    role: 'D',
    layoutType: 'grid',
    sectionOrder: ['Highlights', 'Projects', 'Certifications', 'Skills', 'Profile'],
    animationStyle: 'hover',
    color: 'from-red-700 to-rose-800',
    rating: 5.0,
    uses: 0,
    description: 'Grid-heavy project showcase. Dark theme with hover micro-interactions. Visual but serious.',
    templatePath: '/templates/mark/index.html',
    previewImage: '/templates/previews/automech_preview_1767785580149.png',
    isAITemplate: true,
    style: { primaryColor: '#B91C1C', secondaryColor: '#9F1239', fontFamily: 'Inter', layout: 'modern' },
  },
  {
    id: 10,
    name: 'EngineerX',
    department: 'MECH',
    category: 'Personal Brand Engineer',
    role: 'E',
    layoutType: 'landing',
    sectionOrder: ['Intro', 'Professional Journey', 'Work Showcase', 'Contact CTA'],
    animationStyle: 'hero',
    color: 'from-cyan-600 to-blue-700',
    rating: 5.0,
    uses: 0,
    description: 'Hero-led landing page. Clean modern design with light expressive hero animation.',
    templatePath: '/templates/mark/index.html',
    previewImage: '/templates/previews/engineerx_preview_1767785598042.png',
    isAITemplate: true,
    style: { primaryColor: '#0891B2', secondaryColor: '#1D4ED8', fontFamily: 'Poppins', layout: 'modern' },
  },

  // ═══════════════════════════════════════════════════════════════
  // CIVIL CATEGORY (5 Templates: A, B, C, D, E)
  // ═══════════════════════════════════════════════════════════════

  {
    id: 11,
    name: 'CivilPro',
    department: 'CIVIL',
    category: 'Site / Civil Engineer',
    role: 'A',
    layoutType: 'vertical',
    sectionOrder: ['Profile', 'Projects', 'Experience', 'Certifications', 'Contact'],
    animationStyle: 'fade',
    color: 'from-slate-600 to-gray-700',
    rating: 5.0,
    uses: 0,
    description: 'Classic professional layout. Corporate-style vertical blocks with minimal fade. Trust-first presentation.',
    templatePath: '/templates/iPortfolio/index.html',
    previewImage: '/templates/previews/civilpro_preview_1767785652667.png',
    isAITemplate: true,
    style: { primaryColor: '#475569', secondaryColor: '#374151', fontFamily: 'Roboto', layout: 'classic' },
  },
  {
    id: 12,
    name: 'Structura',
    department: 'CIVIL',
    category: 'Structural Engineer',
    role: 'B',
    layoutType: 'sidebar',
    sectionOrder: ['Skills (Sidebar)', 'Projects', 'Calculations', 'Details'],
    animationStyle: 'slide',
    color: 'from-blue-700 to-indigo-800',
    rating: 5.0,
    uses: 0,
    description: 'Split-screen with skills sidebar. Clean grids with smooth slide animations. Structure-first mindset.',
    templatePath: '/templates/iPortfolio/index.html',
    previewImage: '/templates/previews/structura_preview_1767785679662.png',
    isAITemplate: true,
    style: { primaryColor: '#1D4ED8', secondaryColor: '#3730A3', fontFamily: 'Inter', layout: 'modern' },
  },
  {
    id: 13,
    name: 'BuildTrack',
    department: 'CIVIL',
    category: 'Construction Manager',
    role: 'C',
    layoutType: 'timeline',
    sectionOrder: ['Timeline', 'Work History', 'Certifications', 'Projects', 'Contact'],
    animationStyle: 'scroll-reveal',
    color: 'from-orange-700 to-amber-800',
    rating: 5.0,
    uses: 0,
    description: 'Timeline-based project tracking. Professional blocks with scroll-reveal animations.',
    templatePath: '/templates/iPortfolio/index.html',
    previewImage: '/templates/previews/buildtrack_preview_1767785701679.png',
    isAITemplate: true,
    style: { primaryColor: '#C2410C', secondaryColor: '#92400E', fontFamily: 'Roboto', layout: 'classic' },
  },
  {
    id: 14,
    name: 'SiteView',
    department: 'CIVIL',
    category: 'Field Engineer',
    role: 'D',
    layoutType: 'grid',
    sectionOrder: ['Project Gallery', 'Descriptions', 'Experience', 'Skills', 'Profile'],
    animationStyle: 'hover',
    color: 'from-green-700 to-emerald-800',
    rating: 5.0,
    uses: 0,
    description: 'Grid-based photo gallery. Image-focused layout with hover micro-interactions. Site photos emphasized.',
    templatePath: '/templates/iPortfolio/index.html',
    previewImage: '/templates/previews/siteview_preview_1767785720941.png',
    isAITemplate: true,
    style: { primaryColor: '#15803D', secondaryColor: '#065F46', fontFamily: 'Inter', layout: 'modern' },
  },
  {
    id: 15,
    name: 'InfraLead',
    department: 'CIVIL',
    category: 'Senior Civil Consultant',
    role: 'E',
    layoutType: 'landing',
    sectionOrder: ['Value Proposition', 'Major Projects', 'Credibility', 'Contact CTA'],
    animationStyle: 'hero',
    color: 'from-zinc-700 to-stone-800',
    rating: 5.0,
    uses: 0,
    description: 'Hero-led executive landing page. Slow expressive animations. Senior leadership emphasis.',
    templatePath: '/templates/iPortfolio/index.html',
    previewImage: '/templates/previews/infralead_preview_1767785742064.png',
    isAITemplate: true,
    style: { primaryColor: '#3F3F46', secondaryColor: '#44403C', fontFamily: 'Poppins', layout: 'bold' },
  },

  // ═══════════════════════════════════════════════════════════════
  // BUSINESS CATEGORY (5 Templates: A, B, C, D, E)
  // ═══════════════════════════════════════════════════════════════

  {
    id: 16,
    name: 'ProProfile',
    department: 'BUSINESS',
    category: 'Consultant / Professional',
    role: 'A',
    layoutType: 'vertical',
    sectionOrder: ['Summary', 'Experience', 'Skills', 'Education', 'Contact'],
    animationStyle: 'fade',
    color: 'from-blue-600 to-blue-800',
    rating: 5.0,
    uses: 0,
    description: 'Classic LinkedIn-style layout. Vertical flow with minimal fade animations. Clean and trust-first.',
    templatePath: '/templates/LinkedPro/index.html',
    previewImage: '/templates/previews/proprofile_preview_1767785776275.png',
    isAITemplate: true,
    style: { primaryColor: '#0A66C2', secondaryColor: '#004182', fontFamily: 'Poppins', layout: 'modern' },
  },
  {
    id: 17,
    name: 'ClientFirst',
    department: 'BUSINESS',
    category: 'Freelancer / Agency',
    role: 'B',
    layoutType: 'sidebar',
    sectionOrder: ['Services (Sidebar)', 'Proof', 'Case Studies', 'CTA'],
    animationStyle: 'slide',
    color: 'from-violet-600 to-purple-700',
    rating: 5.0,
    uses: 0,
    description: 'Split-screen with services sidebar. Conversion-focused layout with smooth slide animations.',
    templatePath: '/templates/LinkedPro/index.html',
    previewImage: '/templates/previews/clientfirst_preview_1767785797798.png',
    isAITemplate: true,
    style: { primaryColor: '#7C3AED', secondaryColor: '#6D28D9', fontFamily: 'Inter', layout: 'modern' },
  },
  {
    id: 18,
    name: 'BrandYou',
    department: 'BUSINESS',
    category: 'Founder / Personal Brand',
    role: 'C',
    layoutType: 'timeline',
    sectionOrder: ['Story', 'Career Journey', 'Work', 'Value', 'Contact'],
    animationStyle: 'scroll-reveal',
    color: 'from-pink-600 to-rose-700',
    rating: 5.0,
    uses: 0,
    description: 'Timeline-based narrative. Story-driven layout with scroll-reveal animations. Personal + professional.',
    templatePath: '/templates/LinkedPro/index.html',
    previewImage: '/templates/previews/brandyou_preview_1767785852431.png',
    isAITemplate: true,
    style: { primaryColor: '#DB2777', secondaryColor: '#BE123C', fontFamily: 'Poppins', layout: 'creative' },
  },
  {
    id: 19,
    name: 'CorpClean',
    department: 'BUSINESS',
    category: 'Corporate Professional',
    role: 'D',
    layoutType: 'grid',
    sectionOrder: ['Overview', 'Expertise Cards', 'Experience', 'Skills', 'Profile'],
    animationStyle: 'hover',
    color: 'from-gray-700 to-slate-800',
    rating: 5.0,
    uses: 0,
    description: 'Grid-based expertise showcase. Enterprise-style with hover micro-interactions only. Professional restraint.',
    templatePath: '/templates/LinkedPro/index.html',
    previewImage: '/templates/previews/corpclean_preview_1767785870653.png',
    isAITemplate: true,
    style: { primaryColor: '#374151', secondaryColor: '#1E293B', fontFamily: 'Roboto', layout: 'classic' },
  },
  {
    id: 20,
    name: 'PitchOne',
    department: 'BUSINESS',
    category: 'Sales / Consultant',
    role: 'E',
    layoutType: 'landing',
    sectionOrder: ['Hero', 'Value Proposition', 'Social Proof', 'CTA'],
    animationStyle: 'hero',
    color: 'from-indigo-600 to-blue-700',
    rating: 5.0,
    uses: 0,
    description: 'Hero-led conversion landing page. Expressive hero animation. Optimized for sales and consulting.',
    templatePath: '/templates/LinkedPro/index.html',
    previewImage: '/templates/LinkedPro/images/preview.jpg',
    isAITemplate: true,
    style: { primaryColor: '#4F46E5', secondaryColor: '#1D4ED8', fontFamily: 'Poppins', layout: 'bold' },
  },
];

// Template role descriptions for UI
export const templateRoleDescriptions = {
  A: 'Classic Professional - Vertical resume-style, conservative spacing, minimal animation',
  B: 'Split/Sidebar - Sidebar or split-screen layout, content scrolls independently',
  C: 'Timeline/Story - Career or project progression, scroll-triggered reveals',
  D: 'Card/Grid Focus - Grid-heavy layout, projects as primary, hover interactions',
  E: 'Personal Brand/Landing - Hero-led structure, value proposition first'
};

// Animation style descriptions
export const animationDescriptions = {
  fade: 'Simple fade transitions (300-400ms)',
  slide: 'Smooth slide-in animations (400-500ms)',
  'scroll-reveal': 'Viewport-triggered reveals (500-600ms)',
  hover: 'Hover micro-interactions only',
  hero: 'Expressive hero section animation (600ms)'
};
