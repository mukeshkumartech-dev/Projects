/**
 * Content Rendering Engine
 * Transforms user data into viewpoint-specific content based on template role
 */

import {
    ContentBlock,
    ContentBlockType,
    RenderedContent,
    RenderedSection,
    EmphasisLevel
} from '@/types/content-blocks';
import { getViewpointByRole } from '@/config/template-viewpoints';

export interface PortfolioData {
    // Identity
    name: string;
    title: string;
    headline?: string;
    valueStatement?: string;
    aboutSummary?: string;
    aboutDetailed?: string;
    photo?: string;
    email?: string;
    phone?: string;
    location?: string;

    // Skills
    skillsPrimary?: string[];
    skillsSecondary?: string[];
    tools?: string[];
    certifications?: Array<{ name: string; issuer: string; date: string }>;
    languages?: string[];

    // Experience
    experience?: Array<{
        company: string;
        role: string;
        startDate: string;
        endDate?: string;
        responsibilities?: string[];
        achievements?: string[];
        impact?: string;
    }>;

    // Projects
    projects?: Array<{
        name: string;
        description: string;
        detailedDescription?: string;
        techStack?: string[];
        outcomes?: string[];
        screenshots?: string[];
        link?: string;
    }>;

    // Journey
    milestones?: Array<{
        date: string;
        title: string;
        description: string;
    }>;
    transitions?: Array<{
        from: string;
        to: string;
        reason: string;
    }>;

    // Proof
    metrics?: Array<{ label: string; value: string }>;
    testimonials?: Array<{ text: string; author: string; role: string }>;
    awards?: Array<{ name: string; issuer: string; date: string }>;
    publications?: Array<{ title: string; publisher: string; date: string }>;

    // CTA
    ctaPrimary?: { text: string; link: string };
    ctaSecondary?: { text: string; link: string };
    socialLinks?: Array<{ platform: string; url: string }>;
    availability?: string;
}

export class ContentRenderer {
    private userData: PortfolioData;
    private templateRole: 'A' | 'B' | 'C' | 'D' | 'E';

    constructor(userData: PortfolioData, templateRole: 'A' | 'B' | 'C' | 'D' | 'E') {
        this.userData = userData;
        this.templateRole = templateRole;
    }

    /**
     * Main rendering method - transforms user data into viewpoint-specific content
     */
    render(): RenderedContent {
        const viewpoint = getViewpointByRole(this.templateRole);
        const allBlocks = this.createAllContentBlocks();
        const filteredBlocks = this.filterBlocksByVisibility(allBlocks, viewpoint.visibleBlocks);
        const emphasizedBlocks = this.applyEmphasis(filteredBlocks, viewpoint.emphasis);
        const limitedBlocks = this.applyContentLimits(emphasizedBlocks, viewpoint.contentLimits);
        const sections = this.groupIntoSections(limitedBlocks, viewpoint.sectionOrder);

        return {
            viewpoint: viewpoint.viewpoint,
            sections,
            metadata: {
                totalBlocks: allBlocks.length,
                visibleBlocks: filteredBlocks.length,
                hiddenBlocks: allBlocks.length - filteredBlocks.length
            }
        };
    }

    /**
     * Creates all possible content blocks from user data
     */
    private createAllContentBlocks(): ContentBlock[] {
        const blocks: ContentBlock[] = [];
        let order = 0;

        // Identity blocks
        if (this.userData.headline || this.userData.title) {
            blocks.push({
                type: 'headline',
                data: { headline: this.userData.headline || this.userData.title, name: this.userData.name },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.valueStatement) {
            blocks.push({
                type: 'value_statement',
                data: { statement: this.userData.valueStatement },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.aboutSummary) {
            blocks.push({
                type: 'about_summary',
                data: { summary: this.userData.aboutSummary },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.aboutDetailed) {
            blocks.push({
                type: 'about_detailed',
                data: { detailed: this.userData.aboutDetailed },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.email || this.userData.phone || this.userData.location) {
            blocks.push({
                type: 'contact_info',
                data: {
                    email: this.userData.email,
                    phone: this.userData.phone,
                    location: this.userData.location
                },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        // Skills blocks
        if (this.userData.skillsPrimary && this.userData.skillsPrimary.length > 0) {
            blocks.push({
                type: 'skills_primary',
                data: { skills: this.userData.skillsPrimary },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.skillsSecondary && this.userData.skillsSecondary.length > 0) {
            blocks.push({
                type: 'skills_secondary',
                data: { skills: this.userData.skillsSecondary },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.tools && this.userData.tools.length > 0) {
            blocks.push({
                type: 'skills_tools',
                data: { tools: this.userData.tools },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.certifications && this.userData.certifications.length > 0) {
            blocks.push({
                type: 'skills_certifications',
                data: { certifications: this.userData.certifications },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.languages && this.userData.languages.length > 0) {
            blocks.push({
                type: 'skills_languages',
                data: { languages: this.userData.languages },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        // Experience blocks
        if (this.userData.experience && this.userData.experience.length > 0) {
            blocks.push({
                type: 'experience_timeline',
                data: { experience: this.userData.experience },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });

            blocks.push({
                type: 'experience_companies',
                data: { companies: this.userData.experience.map(e => ({ company: e.company, role: e.role })) },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });

            blocks.push({
                type: 'experience_responsibilities',
                data: { responsibilities: this.userData.experience.flatMap(e => e.responsibilities || []) },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });

            const highlights = this.userData.experience.flatMap(e => e.achievements || []);
            if (highlights.length > 0) {
                blocks.push({
                    type: 'experience_highlights',
                    data: { highlights },
                    visibility: 'visible',
                    emphasis: 'normal',
                    order: order++
                });
            }

            const impacts = this.userData.experience.filter(e => e.impact).map(e => ({ company: e.company, impact: e.impact }));
            if (impacts.length > 0) {
                blocks.push({
                    type: 'experience_impact',
                    data: { impacts },
                    visibility: 'visible',
                    emphasis: 'normal',
                    order: order++
                });
            }
        }

        // Project blocks
        if (this.userData.projects && this.userData.projects.length > 0) {
            blocks.push({
                type: 'projects_grid',
                data: { projects: this.userData.projects },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });

            blocks.push({
                type: 'projects_summary',
                data: { projects: this.userData.projects.map(p => ({ name: p.name, description: p.description })) },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });

            const detailedProjects = this.userData.projects.filter(p => p.detailedDescription);
            if (detailedProjects.length > 0) {
                blocks.push({
                    type: 'projects_detailed',
                    data: { projects: detailedProjects },
                    visibility: 'visible',
                    emphasis: 'normal',
                    order: order++
                });
            }

            const projectsWithTech = this.userData.projects.filter(p => p.techStack && p.techStack.length > 0);
            if (projectsWithTech.length > 0) {
                blocks.push({
                    type: 'projects_tech_stack',
                    data: { projects: projectsWithTech },
                    visibility: 'visible',
                    emphasis: 'normal',
                    order: order++
                });
            }

            const projectsWithOutcomes = this.userData.projects.filter(p => p.outcomes && p.outcomes.length > 0);
            if (projectsWithOutcomes.length > 0) {
                blocks.push({
                    type: 'projects_outcomes',
                    data: { projects: projectsWithOutcomes },
                    visibility: 'visible',
                    emphasis: 'normal',
                    order: order++
                });
            }

            const projectsWithScreenshots = this.userData.projects.filter(p => p.screenshots && p.screenshots.length > 0);
            if (projectsWithScreenshots.length > 0) {
                blocks.push({
                    type: 'projects_screenshots',
                    data: { projects: projectsWithScreenshots },
                    visibility: 'visible',
                    emphasis: 'normal',
                    order: order++
                });
            }
        }

        // Journey blocks
        if (this.userData.milestones && this.userData.milestones.length > 0) {
            blocks.push({
                type: 'journey_milestones',
                data: { milestones: this.userData.milestones },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });

            blocks.push({
                type: 'journey_timeline',
                data: { milestones: this.userData.milestones },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.transitions && this.userData.transitions.length > 0) {
            blocks.push({
                type: 'journey_transitions',
                data: { transitions: this.userData.transitions },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        // Proof blocks
        if (this.userData.metrics && this.userData.metrics.length > 0) {
            blocks.push({
                type: 'proof_metrics',
                data: { metrics: this.userData.metrics },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.testimonials && this.userData.testimonials.length > 0) {
            blocks.push({
                type: 'proof_testimonials',
                data: { testimonials: this.userData.testimonials },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.awards && this.userData.awards.length > 0) {
            blocks.push({
                type: 'proof_awards',
                data: { awards: this.userData.awards },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.publications && this.userData.publications.length > 0) {
            blocks.push({
                type: 'proof_publications',
                data: { publications: this.userData.publications },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        // CTA blocks
        if (this.userData.ctaPrimary) {
            blocks.push({
                type: 'cta_primary',
                data: this.userData.ctaPrimary,
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.ctaSecondary) {
            blocks.push({
                type: 'cta_secondary',
                data: this.userData.ctaSecondary,
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.socialLinks && this.userData.socialLinks.length > 0) {
            blocks.push({
                type: 'cta_social',
                data: { links: this.userData.socialLinks },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        if (this.userData.availability) {
            blocks.push({
                type: 'cta_availability',
                data: { status: this.userData.availability },
                visibility: 'visible',
                emphasis: 'normal',
                order: order++
            });
        }

        return blocks;
    }

    /**
     * Filters blocks based on viewpoint visibility rules
     */
    private filterBlocksByVisibility(
        blocks: ContentBlock[],
        visibleTypes: ContentBlockType[]
    ): ContentBlock[] {
        return blocks.map(block => ({
            ...block,
            visibility: visibleTypes.includes(block.type) ? 'visible' : 'hidden'
        })).filter(block => block.visibility === 'visible');
    }

    /**
     * Applies emphasis levels to blocks based on viewpoint configuration
     */
    private applyEmphasis(
        blocks: ContentBlock[],
        emphasisConfig: Partial<Record<ContentBlockType, EmphasisLevel>>
    ): ContentBlock[] {
        return blocks.map(block => ({
            ...block,
            emphasis: emphasisConfig[block.type] || 'normal'
        }));
    }

    /**
     * Applies content limits (e.g., show only top 3 projects)
     */
    private applyContentLimits(
        blocks: ContentBlock[],
        limits?: Partial<Record<ContentBlockType, number>>
    ): ContentBlock[] {
        if (!limits) return blocks;

        return blocks.map(block => {
            const limit = limits[block.type];
            if (!limit) return block;

            // Apply limit to array data
            if (Array.isArray(block.data.projects)) {
                return {
                    ...block,
                    data: {
                        ...block.data,
                        projects: block.data.projects.slice(0, limit)
                    }
                };
            }

            if (Array.isArray(block.data.skills)) {
                return {
                    ...block,
                    data: {
                        ...block.data,
                        skills: block.data.skills.slice(0, limit)
                    }
                };
            }

            if (Array.isArray(block.data.companies)) {
                return {
                    ...block,
                    data: {
                        ...block.data,
                        companies: block.data.companies.slice(0, limit)
                    }
                };
            }

            if (Array.isArray(block.data.testimonials)) {
                return {
                    ...block,
                    data: {
                        ...block.data,
                        testimonials: block.data.testimonials.slice(0, limit)
                    }
                };
            }

            return block;
        });
    }

    /**
     * Groups blocks into sections based on viewpoint section order
     */
    private groupIntoSections(
        blocks: ContentBlock[],
        sectionOrder: string[]
    ): RenderedSection[] {
        const sections: RenderedSection[] = [];

        // Map block types to section names
        const blockToSection: Record<string, string> = {
            headline: 'identity',
            value_statement: 'identity',
            about_summary: 'identity',
            about_detailed: 'identity',
            photo: 'identity',
            contact_info: 'contact',

            skills_primary: 'skills',
            skills_secondary: 'skills',
            skills_tools: 'skills',
            skills_certifications: 'skills',
            skills_languages: 'skills',

            experience_timeline: 'experience',
            experience_highlights: 'experience',
            experience_companies: 'experience',
            experience_responsibilities: 'experience',
            experience_impact: 'experience',

            projects_grid: 'projects',
            projects_summary: 'projects',
            projects_detailed: 'projects',
            projects_tech_stack: 'projects',
            projects_outcomes: 'projects',
            projects_screenshots: 'projects',

            journey_timeline: 'journey',
            journey_milestones: 'journey',
            journey_transitions: 'journey',
            journey_learning: 'journey',

            proof_metrics: 'proof',
            proof_testimonials: 'proof',
            proof_awards: 'proof',
            proof_publications: 'proof',

            cta_primary: 'contact',
            cta_secondary: 'contact',
            cta_social: 'contact',
            cta_availability: 'contact'
        };

        // Group blocks by section
        const sectionMap = new Map<string, ContentBlock[]>();
        blocks.forEach(block => {
            const sectionName = blockToSection[block.type] || 'other';
            if (!sectionMap.has(sectionName)) {
                sectionMap.set(sectionName, []);
            }
            sectionMap.get(sectionName)!.push(block);
        });

        // Create sections in the specified order
        sectionOrder.forEach((sectionName, index) => {
            const sectionBlocks = sectionMap.get(sectionName) || sectionMap.get(sectionName.toLowerCase()) || [];
            if (sectionBlocks.length > 0) {
                sections.push({
                    name: sectionName,
                    blocks: sectionBlocks,
                    order: index
                });
            }
        });

        return sections;
    }
}

/**
 * Helper function to render content for a specific template role
 */
export function renderContentForRole(
    userData: PortfolioData,
    role: 'A' | 'B' | 'C' | 'D' | 'E'
): RenderedContent {
    const renderer = new ContentRenderer(userData, role);
    return renderer.render();
}
