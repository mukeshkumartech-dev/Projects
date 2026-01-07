/**
 * Content Block Type Definitions
 * Defines all micro-blocks that can be shown, hidden, or emphasized in templates
 */

export type ContentBlockType =
    // Identity Blocks
    | 'headline'
    | 'value_statement'
    | 'about_summary'
    | 'about_detailed'
    | 'photo'
    | 'contact_info'
    // Skills Blocks
    | 'skills_primary'
    | 'skills_secondary'
    | 'skills_tools'
    | 'skills_certifications'
    | 'skills_languages'
    // Experience Blocks
    | 'experience_timeline'
    | 'experience_highlights'
    | 'experience_companies'
    | 'experience_responsibilities'
    | 'experience_impact'
    // Project Blocks
    | 'projects_grid'
    | 'projects_summary'
    | 'projects_detailed'
    | 'projects_tech_stack'
    | 'projects_outcomes'
    | 'projects_screenshots'
    // Journey Blocks
    | 'journey_timeline'
    | 'journey_milestones'
    | 'journey_transitions'
    | 'journey_learning'
    // Proof Blocks
    | 'proof_metrics'
    | 'proof_testimonials'
    | 'proof_awards'
    | 'proof_publications'
    // CTA Blocks
    | 'cta_primary'
    | 'cta_secondary'
    | 'cta_social'
    | 'cta_availability';

export type EmphasisLevel =
    | 'hidden'       // Not shown at all
    | 'compressed'   // Minimal space, brief content
    | 'normal'       // Standard presentation
    | 'prominent'    // Highlighted, more space
    | 'expanded'     // Full details, maximum space
    | 'hero';        // Hero section treatment

export type ViewpointType =
    | 'recruiter'    // Role A: Is this person qualified?
    | 'skill_depth'  // Role B: What can they do?
    | 'journey'      // Role C: How did they grow?
    | 'proof'        // Role D: Show me real work
    | 'brand';       // Role E: Why remember them?

export interface ContentBlock {
    type: ContentBlockType;
    data: any;  // Actual user data for this block
    visibility: 'visible' | 'hidden';
    emphasis: EmphasisLevel;
    order: number;
    tone?: 'factual' | 'narrative' | 'technical' | 'personal' | 'professional';
}

export interface TemplateViewpoint {
    role: 'A' | 'B' | 'C' | 'D' | 'E';
    viewpoint: ViewpointType;
    question: string;  // The question this viewpoint answers
    priority: string[];  // Content priority order
    visibleBlocks: ContentBlockType[];
    hiddenBlocks: ContentBlockType[];
    emphasis: Partial<Record<ContentBlockType, EmphasisLevel>>;
    sectionOrder: string[];
    contentLimits?: Partial<Record<ContentBlockType, number>>;  // Max items to show
}

export interface RenderedSection {
    name: string;
    blocks: ContentBlock[];
    order: number;
}

export interface RenderedContent {
    viewpoint: ViewpointType;
    sections: RenderedSection[];
    metadata: {
        totalBlocks: number;
        visibleBlocks: number;
        hiddenBlocks: number;
    };
}
