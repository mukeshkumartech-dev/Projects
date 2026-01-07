/**
 * Template Viewpoint Configurations
 * Defines how each template role (A-E) controls content visibility and emphasis
 */

import { TemplateViewpoint } from '@/types/content-blocks';

export const templateViewpoints: Record<'A' | 'B' | 'C' | 'D' | 'E', TemplateViewpoint> = {
    // ═══════════════════════════════════════════════════════════════
    // ROLE A: RECRUITER VIEW
    // Question: "Is this person qualified?"
    // Priority: Experience > Skills > Projects (summary)
    // ═══════════════════════════════════════════════════════════════
    A: {
        role: 'A',
        viewpoint: 'recruiter',
        question: 'Is this person qualified?',
        priority: ['experience', 'skills', 'projects'],

        visibleBlocks: [
            'headline',
            'about_summary',
            'contact_info',
            'experience_timeline',
            'experience_companies',
            'experience_responsibilities',
            'skills_primary',
            'skills_certifications',
            'projects_summary',
            'proof_metrics',
            'cta_primary'
        ],

        hiddenBlocks: [
            'value_statement',
            'about_detailed',
            'journey_timeline',
            'journey_milestones',
            'journey_transitions',
            'journey_learning',
            'projects_detailed',
            'projects_screenshots',
            'projects_tech_stack',
            'skills_secondary',
            'skills_tools',
            'proof_testimonials',
            'proof_awards',
            'cta_social',
            'cta_secondary'
        ],

        emphasis: {
            experience_timeline: 'expanded',
            experience_companies: 'prominent',
            skills_primary: 'prominent',
            skills_certifications: 'normal',
            projects_summary: 'compressed',
            about_summary: 'normal',
            proof_metrics: 'normal'
        },

        sectionOrder: [
            'identity',
            'experience',
            'skills',
            'projects',
            'contact'
        ],

        contentLimits: {
            projects_summary: 5,  // Max 5 projects
            skills_primary: 8     // Max 8 skills
        }
    },

    // ═══════════════════════════════════════════════════════════════
    // ROLE B: SKILL DEPTH VIEW
    // Question: "What can this person actually do?"
    // Priority: Skills > Tools > Tech Stack
    // ═══════════════════════════════════════════════════════════════
    B: {
        role: 'B',
        viewpoint: 'skill_depth',
        question: 'What can this person actually do?',
        priority: ['skills', 'tools', 'tech_stack'],

        visibleBlocks: [
            'headline',
            'skills_primary',
            'skills_secondary',
            'skills_tools',
            'skills_certifications',
            'skills_languages',
            'projects_tech_stack',
            'projects_summary',
            'experience_companies',
            'about_summary',
            'cta_primary'
        ],

        hiddenBlocks: [
            'value_statement',
            'about_detailed',
            'journey_timeline',
            'journey_milestones',
            'journey_transitions',
            'experience_timeline',
            'experience_responsibilities',
            'experience_impact',
            'projects_detailed',
            'projects_screenshots',
            'proof_testimonials',
            'proof_awards',
            'cta_social'
        ],

        emphasis: {
            skills_primary: 'expanded',
            skills_secondary: 'prominent',
            skills_tools: 'expanded',
            skills_certifications: 'prominent',
            projects_tech_stack: 'prominent',
            experience_companies: 'compressed',
            about_summary: 'compressed'
        },

        sectionOrder: [
            'skills',
            'projects',
            'experience',
            'contact'
        ],

        contentLimits: {
            experience_companies: 3  // Only show last 3 companies
        }
    },

    // ═══════════════════════════════════════════════════════════════
    // ROLE C: STORY / JOURNEY VIEW
    // Question: "How did this person grow?"
    // Priority: Timeline > Milestones > Growth
    // ═══════════════════════════════════════════════════════════════
    C: {
        role: 'C',
        viewpoint: 'journey',
        question: 'How did this person grow?',
        priority: ['timeline', 'milestones', 'growth'],

        visibleBlocks: [
            'headline',
            'value_statement',
            'about_detailed',
            'journey_timeline',
            'journey_milestones',
            'journey_transitions',
            'journey_learning',
            'projects_detailed',
            'experience_impact',
            'skills_primary',
            'cta_primary'
        ],

        hiddenBlocks: [
            'about_summary',
            'skills_secondary',
            'skills_tools',
            'skills_certifications',
            'experience_timeline',
            'experience_responsibilities',
            'experience_companies',
            'projects_summary',
            'projects_tech_stack',
            'projects_grid',
            'proof_metrics',
            'cta_social'
        ],

        emphasis: {
            journey_timeline: 'expanded',
            journey_milestones: 'prominent',
            journey_transitions: 'prominent',
            about_detailed: 'expanded',
            projects_detailed: 'prominent',
            experience_impact: 'normal',
            skills_primary: 'compressed'
        },

        sectionOrder: [
            'identity',
            'journey',
            'projects',
            'experience',
            'contact'
        ],

        contentLimits: {
            projects_detailed: 3,  // Only 3 key projects with full narrative
            skills_primary: 5      // Only top 5 skills
        }
    },

    // ═══════════════════════════════════════════════════════════════
    // ROLE D: PROOF / WORK VIEW
    // Question: "Show me real work."
    // Priority: Projects > Outcomes > Evidence
    // ═══════════════════════════════════════════════════════════════
    D: {
        role: 'D',
        viewpoint: 'proof',
        question: 'Show me real work.',
        priority: ['projects', 'outcomes', 'evidence'],

        visibleBlocks: [
            'headline',
            'projects_grid',
            'projects_detailed',
            'projects_screenshots',
            'projects_outcomes',
            'projects_tech_stack',
            'proof_metrics',
            'proof_testimonials',
            'skills_primary',
            'cta_primary'
        ],

        hiddenBlocks: [
            'value_statement',
            'about_summary',
            'about_detailed',
            'experience_timeline',
            'experience_companies',
            'experience_responsibilities',
            'journey_timeline',
            'journey_milestones',
            'skills_secondary',
            'skills_tools',
            'skills_certifications',
            'cta_social'
        ],

        emphasis: {
            projects_grid: 'expanded',
            projects_detailed: 'expanded',
            projects_screenshots: 'prominent',
            projects_outcomes: 'prominent',
            proof_metrics: 'prominent',
            proof_testimonials: 'normal',
            skills_primary: 'compressed'
        },

        sectionOrder: [
            'projects',
            'proof',
            'skills',
            'contact'
        ],

        contentLimits: {
            skills_primary: 6  // Only top 6 skills (implied from work)
        }
    },

    // ═══════════════════════════════════════════════════════════════
    // ROLE E: PERSONAL BRAND VIEW
    // Question: "Why should I remember this person?"
    // Priority: Identity > Value > Highlights
    // ═══════════════════════════════════════════════════════════════
    E: {
        role: 'E',
        viewpoint: 'brand',
        question: 'Why should I remember this person?',
        priority: ['identity', 'value', 'highlights'],

        visibleBlocks: [
            'headline',
            'value_statement',
            'about_detailed',
            'proof_awards',
            'proof_testimonials',
            'projects_grid',
            'skills_primary',
            'cta_primary',
            'cta_secondary',
            'cta_social'
        ],

        hiddenBlocks: [
            'about_summary',
            'experience_timeline',
            'experience_companies',
            'experience_responsibilities',
            'experience_impact',
            'journey_timeline',
            'journey_milestones',
            'projects_detailed',
            'projects_summary',
            'projects_tech_stack',
            'skills_secondary',
            'skills_tools',
            'skills_certifications',
            'proof_metrics'
        ],

        emphasis: {
            headline: 'hero',
            value_statement: 'prominent',
            about_detailed: 'prominent',
            proof_awards: 'prominent',
            proof_testimonials: 'prominent',
            projects_grid: 'normal',
            skills_primary: 'compressed',
            cta_primary: 'prominent'
        },

        sectionOrder: [
            'hero',
            'highlights',
            'proof',
            'skills',
            'contact'
        ],

        contentLimits: {
            projects_grid: 3,      // Only top 3 projects
            skills_primary: 5,     // Only top 5 skills
            proof_testimonials: 2  // Only best 2 testimonials
        }
    }
};

// Helper function to get viewpoint by role
export function getViewpointByRole(role: 'A' | 'B' | 'C' | 'D' | 'E'): TemplateViewpoint {
    return templateViewpoints[role];
}

// Helper function to check if a block is visible in a viewpoint
export function isBlockVisible(
    blockType: string,
    role: 'A' | 'B' | 'C' | 'D' | 'E'
): boolean {
    const viewpoint = templateViewpoints[role];
    return viewpoint.visibleBlocks.includes(blockType as any);
}

// Helper function to get emphasis level for a block
export function getBlockEmphasis(
    blockType: string,
    role: 'A' | 'B' | 'C' | 'D' | 'E'
): string {
    const viewpoint = templateViewpoints[role];
    return viewpoint.emphasis[blockType as any] || 'normal';
}
