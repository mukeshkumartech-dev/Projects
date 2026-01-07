/**
 * HTML Template Generator
 * Generates actual HTML from rendered content based on viewpoint configuration
 * This makes templates ACTUALLY different internally, not just visually
 */

import { RenderedContent, RenderedSection, ContentBlock, EmphasisLevel } from '@/types/content-blocks';
import { PortfolioData } from '@/lib/content-renderer';

export interface HTMLGeneratorOptions {
    baseTemplate?: 'hudson' | 'linkedpro' | 'iportfolio' | 'mark';
    theme?: {
        primaryColor?: string;
        secondaryColor?: string;
        fontFamily?: string;
    };
}

export class HTMLTemplateGenerator {
    private renderedContent: RenderedContent;
    private userData: PortfolioData;
    private options: HTMLGeneratorOptions;

    constructor(
        renderedContent: RenderedContent,
        userData: PortfolioData,
        options: HTMLGeneratorOptions = {}
    ) {
        this.renderedContent = renderedContent;
        this.userData = userData;
        this.options = options;
    }

    /**
     * Generate complete HTML document
     */
    generateHTML(): string {
        const sections = this.renderedContent.sections
            .sort((a, b) => a.order - b.order)
            .map(section => this.generateSection(section))
            .join('\n\n');

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${this.userData.name} - Portfolio</title>
    ${this.generateStyles()}
</head>
<body>
    ${this.generateHeader()}
    <main class="portfolio-content">
        ${sections}
    </main>
    ${this.generateFooter()}
    ${this.generateScripts()}
</body>
</html>`;
    }

    /**
     * Generate a section based on its content blocks
     */
    private generateSection(section: RenderedSection): string {
        const sectionClass = `section-${section.name.toLowerCase()}`;
        const blocks = section.blocks.map(block => this.generateBlock(block)).join('\n');

        return `
    <section id="${section.name.toLowerCase()}" class="${sectionClass}">
        <div class="container">
            ${blocks}
        </div>
    </section>`;
    }

    /**
     * Generate HTML for a content block based on its type and emphasis
     */
    private generateBlock(block: ContentBlock): string {
        const emphasisClass = `emphasis-${block.emphasis}`;

        switch (block.type) {
            case 'headline':
                return this.generateHeadline(block);
            case 'value_statement':
                return this.generateValueStatement(block);
            case 'about_summary':
                return this.generateAboutSummary(block);
            case 'about_detailed':
                return this.generateAboutDetailed(block);
            case 'skills_primary':
                return this.generateSkillsPrimary(block);
            case 'skills_secondary':
                return this.generateSkillsSecondary(block);
            case 'skills_tools':
                return this.generateSkillsTools(block);
            case 'skills_certifications':
                return this.generateCertifications(block);
            case 'experience_timeline':
                return this.generateExperienceTimeline(block);
            case 'experience_companies':
                return this.generateExperienceCompanies(block);
            case 'projects_grid':
                return this.generateProjectsGrid(block);
            case 'projects_summary':
                return this.generateProjectsSummary(block);
            case 'projects_detailed':
                return this.generateProjectsDetailed(block);
            case 'projects_tech_stack':
                return this.generateProjectsTechStack(block);
            case 'projects_outcomes':
                return this.generateProjectsOutcomes(block);
            case 'journey_timeline':
                return this.generateJourneyTimeline(block);
            case 'journey_milestones':
                return this.generateJourneyMilestones(block);
            case 'proof_metrics':
                return this.generateProofMetrics(block);
            case 'proof_testimonials':
                return this.generateProofTestimonials(block);
            case 'proof_awards':
                return this.generateProofAwards(block);
            case 'contact_info':
                return this.generateContactInfo(block);
            case 'cta_primary':
                return this.generateCTAPrimary(block);
            case 'cta_social':
                return this.generateCTASocial(block);
            default:
                return '';
        }
    }

    // ============================================================================
    // BLOCK GENERATORS - Each creates HTML for a specific content block type
    // ============================================================================

    private generateHeadline(block: ContentBlock): string {
        const { headline, name } = block.data;
        const tag = block.emphasis === 'hero' ? 'h1' : 'h2';
        const className = block.emphasis === 'hero' ? 'hero-headline' : 'headline';

        return `
    <div class="block-headline ${className}">
        <${tag} class="emphasis-${block.emphasis}">${headline || name}</${tag}>
    </div>`;
    }

    private generateValueStatement(block: ContentBlock): string {
        const { statement } = block.data;
        const className = block.emphasis === 'prominent' ? 'value-statement-prominent' : 'value-statement';

        return `
    <div class="block-value-statement ${className}">
        <p class="emphasis-${block.emphasis}">${statement}</p>
    </div>`;
    }

    private generateAboutSummary(block: ContentBlock): string {
        const { summary } = block.data;
        return `
    <div class="block-about-summary emphasis-${block.emphasis}">
        <p>${summary}</p>
    </div>`;
    }

    private generateAboutDetailed(block: ContentBlock): string {
        const { detailed } = block.data;
        return `
    <div class="block-about-detailed emphasis-${block.emphasis}">
        <div class="about-content">
            <p>${detailed}</p>
        </div>
    </div>`;
    }

    private generateSkillsPrimary(block: ContentBlock): string {
        const { skills } = block.data;
        const skillsHTML = skills.map((skill: string) =>
            `<li class="skill-item">${skill}</li>`
        ).join('');

        return `
    <div class="block-skills-primary emphasis-${block.emphasis}">
        <h3>Skills</h3>
        <ul class="skills-list">
            ${skillsHTML}
        </ul>
    </div>`;
    }

    private generateSkillsSecondary(block: ContentBlock): string {
        const { skills } = block.data;
        const skillsHTML = skills.map((skill: string) =>
            `<span class="skill-tag">${skill}</span>`
        ).join('');

        return `
    <div class="block-skills-secondary emphasis-${block.emphasis}">
        <h4>Additional Skills</h4>
        <div class="skills-tags">
            ${skillsHTML}
        </div>
    </div>`;
    }

    private generateSkillsTools(block: ContentBlock): string {
        const { tools } = block.data;
        const toolsHTML = tools.map((tool: string) =>
            `<div class="tool-item">${tool}</div>`
        ).join('');

        return `
    <div class="block-skills-tools emphasis-${block.emphasis}">
        <h3>Tools & Technologies</h3>
        <div class="tools-grid">
            ${toolsHTML}
        </div>
    </div>`;
    }

    private generateCertifications(block: ContentBlock): string {
        const { certifications } = block.data;
        const certsHTML = certifications.map((cert: any) => `
        <div class="certification-item">
            <h4>${cert.name}</h4>
            <p>${cert.issuer} • ${cert.date}</p>
        </div>
    `).join('');

        return `
    <div class="block-certifications emphasis-${block.emphasis}">
        <h3>Certifications</h3>
        ${certsHTML}
    </div>`;
    }

    private generateExperienceTimeline(block: ContentBlock): string {
        const { experience } = block.data;
        const expHTML = experience.map((exp: any) => `
        <div class="experience-item">
            <div class="experience-header">
                <h3>${exp.role}</h3>
                <span class="company">${exp.company}</span>
                <span class="dates">${exp.startDate} - ${exp.endDate || 'Present'}</span>
            </div>
            ${exp.responsibilities ? `
                <ul class="responsibilities">
                    ${exp.responsibilities.map((r: string) => `<li>${r}</li>`).join('')}
                </ul>
            ` : ''}
            ${exp.achievements ? `
                <ul class="achievements">
                    ${exp.achievements.map((a: string) => `<li>${a}</li>`).join('')}
                </ul>
            ` : ''}
        </div>
    `).join('');

        return `
    <div class="block-experience-timeline emphasis-${block.emphasis}">
        <h2>Experience</h2>
        <div class="timeline">
            ${expHTML}
        </div>
    </div>`;
    }

    private generateExperienceCompanies(block: ContentBlock): string {
        const { companies } = block.data;
        const companiesHTML = companies.map((c: any) => `
        <div class="company-item">
            <strong>${c.company}</strong>
            <span>${c.role}</span>
        </div>
    `).join('');

        return `
    <div class="block-experience-companies emphasis-${block.emphasis}">
        <h3>Companies</h3>
        ${companiesHTML}
    </div>`;
    }

    private generateProjectsGrid(block: ContentBlock): string {
        const { projects } = block.data;
        const projectsHTML = projects.map((project: any) => `
        <div class="project-card">
            ${project.screenshots && project.screenshots.length > 0 ? `
                <img src="${project.screenshots[0]}" alt="${project.name}" class="project-image">
            ` : ''}
            <h3>${project.name}</h3>
            <p>${project.description}</p>
            ${project.link ? `<a href="${project.link}" class="project-link">View Project</a>` : ''}
        </div>
    `).join('');

        return `
    <div class="block-projects-grid emphasis-${block.emphasis}">
        <h2>Projects</h2>
        <div class="projects-grid">
            ${projectsHTML}
        </div>
    </div>`;
    }

    private generateProjectsSummary(block: ContentBlock): string {
        const { projects } = block.data;
        const projectsHTML = projects.map((project: any) => `
        <div class="project-summary">
            <h4>${project.name}</h4>
            <p>${project.description}</p>
        </div>
    `).join('');

        return `
    <div class="block-projects-summary emphasis-${block.emphasis}">
        ${projectsHTML}
    </div>`;
    }

    private generateProjectsDetailed(block: ContentBlock): string {
        const { projects } = block.data;
        const projectsHTML = projects.map((project: any) => `
        <div class="project-detailed">
            <h3>${project.name}</h3>
            <p class="project-description">${project.detailedDescription || project.description}</p>
            ${project.outcomes ? `
                <div class="project-outcomes">
                    <h4>Outcomes</h4>
                    <ul>
                        ${project.outcomes.map((o: string) => `<li>${o}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
        </div>
    `).join('');

        return `
    <div class="block-projects-detailed emphasis-${block.emphasis}">
        ${projectsHTML}
    </div>`;
    }

    private generateProjectsTechStack(block: ContentBlock): string {
        const { projects } = block.data;
        const projectsHTML = projects.map((project: any) => `
        <div class="project-tech">
            <h4>${project.name}</h4>
            <div class="tech-stack">
                ${project.techStack.map((tech: string) => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
        </div>
    `).join('');

        return `
    <div class="block-projects-tech-stack emphasis-${block.emphasis}">
        <h3>Technologies Used</h3>
        ${projectsHTML}
    </div>`;
    }

    private generateProjectsOutcomes(block: ContentBlock): string {
        const { projects } = block.data;
        const outcomesHTML = projects.map((project: any) => `
        <div class="project-outcomes-block">
            <h4>${project.name}</h4>
            <ul class="outcomes-list">
                ${project.outcomes.map((o: string) => `<li class="outcome-item">${o}</li>`).join('')}
            </ul>
        </div>
    `).join('');

        return `
    <div class="block-projects-outcomes emphasis-${block.emphasis}">
        <h3>Results & Impact</h3>
        ${outcomesHTML}
    </div>`;
    }

    private generateJourneyTimeline(block: ContentBlock): string {
        const { milestones } = block.data;
        const timelineHTML = milestones.map((milestone: any) => `
        <div class="timeline-item">
            <div class="timeline-date">${milestone.date}</div>
            <div class="timeline-content">
                <h4>${milestone.title}</h4>
                <p>${milestone.description}</p>
            </div>
        </div>
    `).join('');

        return `
    <div class="block-journey-timeline emphasis-${block.emphasis}">
        <h2>My Journey</h2>
        <div class="timeline-container">
            ${timelineHTML}
        </div>
    </div>`;
    }

    private generateJourneyMilestones(block: ContentBlock): string {
        const { milestones } = block.data;
        const milestonesHTML = milestones.map((milestone: any) => `
        <div class="milestone-card">
            <span class="milestone-date">${milestone.date}</span>
            <h3>${milestone.title}</h3>
            <p>${milestone.description}</p>
        </div>
    `).join('');

        return `
    <div class="block-journey-milestones emphasis-${block.emphasis}">
        <h2>Key Milestones</h2>
        <div class="milestones-grid">
            ${milestonesHTML}
        </div>
    </div>`;
    }

    private generateProofMetrics(block: ContentBlock): string {
        const { metrics } = block.data;
        const metricsHTML = metrics.map((metric: any) => `
        <div class="metric-item">
            <div class="metric-value">${metric.value}</div>
            <div class="metric-label">${metric.label}</div>
        </div>
    `).join('');

        return `
    <div class="block-proof-metrics emphasis-${block.emphasis}">
        <div class="metrics-grid">
            ${metricsHTML}
        </div>
    </div>`;
    }

    private generateProofTestimonials(block: ContentBlock): string {
        const { testimonials } = block.data;
        const testimonialsHTML = testimonials.map((testimonial: any) => `
        <div class="testimonial-card">
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">
                <strong>${testimonial.author}</strong>
                <span>${testimonial.role}</span>
            </div>
        </div>
    `).join('');

        return `
    <div class="block-proof-testimonials emphasis-${block.emphasis}">
        <h2>Testimonials</h2>
        <div class="testimonials-container">
            ${testimonialsHTML}
        </div>
    </div>`;
    }

    private generateProofAwards(block: ContentBlock): string {
        const { awards } = block.data;
        const awardsHTML = awards.map((award: any) => `
        <div class="award-item">
            <h4>${award.name}</h4>
            <p>${award.issuer} • ${award.date}</p>
        </div>
    `).join('');

        return `
    <div class="block-proof-awards emphasis-${block.emphasis}">
        <h2>Awards & Recognition</h2>
        ${awardsHTML}
    </div>`;
    }

    private generateContactInfo(block: ContentBlock): string {
        const { email, phone, location } = block.data;
        return `
    <div class="block-contact-info emphasis-${block.emphasis}">
        ${email ? `<div class="contact-item"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></div>` : ''}
        ${phone ? `<div class="contact-item"><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></div>` : ''}
        ${location ? `<div class="contact-item"><strong>Location:</strong> ${location}</div>` : ''}
    </div>`;
    }

    private generateCTAPrimary(block: ContentBlock): string {
        const { text, link } = block.data;
        const buttonClass = block.emphasis === 'prominent' ? 'btn-primary-prominent' : 'btn-primary';

        return `
    <div class="block-cta-primary emphasis-${block.emphasis}">
        <a href="${link}" class="${buttonClass}">${text}</a>
    </div>`;
    }

    private generateCTASocial(block: ContentBlock): string {
        const { links } = block.data;
        const linksHTML = links.map((link: any) => `
        <a href="${link.url}" class="social-link" target="_blank" rel="noopener">${link.platform}</a>
    `).join('');

        return `
    <div class="block-cta-social emphasis-${block.emphasis}">
        <div class="social-links">
            ${linksHTML}
        </div>
    </div>`;
    }

    // ============================================================================
    // LAYOUT GENERATORS
    // ============================================================================

    private generateHeader(): string {
        return `
    <header class="site-header">
        <nav class="main-nav">
            <a href="#" class="logo">${this.userData.name}</a>
        </nav>
    </header>`;
    }

    private generateFooter(): string {
        return `
    <footer class="site-footer">
        <p>&copy; ${new Date().getFullYear()} ${this.userData.name}. All rights reserved.</p>
    </footer>`;
    }

    private generateStyles(): string {
        const primaryColor = this.options.theme?.primaryColor || '#3b82f6';
        const secondaryColor = this.options.theme?.secondaryColor || '#1e40af';
        const fontFamily = this.options.theme?.fontFamily || 'system-ui, -apple-system, sans-serif';

        return `
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${fontFamily}; line-height: 1.6; color: #333; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        
        /* Emphasis Levels */
        .emphasis-hero { font-size: 3rem; font-weight: bold; margin: 2rem 0; }
        .emphasis-expanded { padding: 2rem 0; }
        .emphasis-prominent { padding: 1.5rem 0; font-weight: 600; }
        .emphasis-normal { padding: 1rem 0; }
        .emphasis-compressed { padding: 0.5rem 0; font-size: 0.9rem; }
        
        /* Sections */
        section { padding: 4rem 0; }
        section h2 { font-size: 2rem; margin-bottom: 2rem; color: ${primaryColor}; }
        section h3 { font-size: 1.5rem; margin: 1.5rem 0 1rem; }
        
        /* Header */
        .site-header { background: ${primaryColor}; color: white; padding: 1rem 0; }
        .main-nav { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        .logo { color: white; text-decoration: none; font-size: 1.5rem; font-weight: bold; }
        
        /* Hero Headline */
        .hero-headline h1 { font-size: 4rem; font-weight: 900; margin: 3rem 0; }
        
        /* Skills */
        .skills-list { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; }
        .skill-item { background: #f3f4f6; padding: 0.75rem; border-radius: 0.5rem; text-align: center; }
        .skills-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .skill-tag { background: ${primaryColor}; color: white; padding: 0.5rem 1rem; border-radius: 2rem; font-size: 0.875rem; }
        
        /* Tools Grid */
        .tools-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 1rem; }
        .tool-item { background: #f9fafb; padding: 1rem; border-radius: 0.5rem; text-align: center; border: 1px solid #e5e7eb; }
        
        /* Experience */
        .timeline { border-left: 2px solid ${primaryColor}; padding-left: 2rem; }
        .experience-item { margin-bottom: 2rem; position: relative; }
        .experience-item::before { content: ''; position: absolute; left: -2.5rem; top: 0; width: 1rem; height: 1rem; background: ${primaryColor}; border-radius: 50%; }
        .experience-header { margin-bottom: 1rem; }
        .company { display: block; font-weight: 600; color: ${primaryColor}; }
        .dates { display: block; color: #6b7280; font-size: 0.875rem; }
        .responsibilities, .achievements { margin-left: 1.5rem; margin-top: 0.5rem; }
        
        /* Projects */
        .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
        .project-card { background: white; border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 1.5rem; transition: transform 0.2s; }
        .project-card:hover { transform: translateY(-4px); box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .project-image { width: 100%; height: 200px; object-fit: cover; border-radius: 0.5rem; margin-bottom: 1rem; }
        .project-link { display: inline-block; margin-top: 1rem; color: ${primaryColor}; text-decoration: none; }
        .tech-stack { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; }
        .tech-tag { background: #e0e7ff; color: ${secondaryColor}; padding: 0.25rem 0.75rem; border-radius: 0.25rem; font-size: 0.75rem; }
        
        /* Journey Timeline */
        .timeline-container { position: relative; padding-left: 2rem; }
        .timeline-item { margin-bottom: 2rem; position: relative; }
        .timeline-date { font-weight: 600; color: ${primaryColor}; margin-bottom: 0.5rem; }
        
        /* Metrics */
        .metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; text-align: center; }
        .metric-value { font-size: 3rem; font-weight: bold; color: ${primaryColor}; }
        .metric-label { color: #6b7280; margin-top: 0.5rem; }
        
        /* Testimonials */
        .testimonials-container { display: grid; gap: 2rem; }
        .testimonial-card { background: #f9fafb; padding: 2rem; border-radius: 0.5rem; border-left: 4px solid ${primaryColor}; }
        .testimonial-text { font-style: italic; margin-bottom: 1rem; }
        .testimonial-author strong { display: block; }
        .testimonial-author span { color: #6b7280; font-size: 0.875rem; }
        
        /* CTA */
        .btn-primary, .btn-primary-prominent { display: inline-block; background: ${primaryColor}; color: white; padding: 1rem 2rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600; transition: background 0.2s; }
        .btn-primary:hover, .btn-primary-prominent:hover { background: ${secondaryColor}; }
        .btn-primary-prominent { padding: 1.5rem 3rem; font-size: 1.25rem; }
        
        /* Social Links */
        .social-links { display: flex; gap: 1rem; }
        .social-link { color: ${primaryColor}; text-decoration: none; padding: 0.5rem 1rem; border: 1px solid ${primaryColor}; border-radius: 0.25rem; }
        
        /* Footer */
        .site-footer { background: #1f2937; color: white; padding: 2rem 0; text-align: center; margin-top: 4rem; }
    </style>`;
    }

    private generateScripts(): string {
        return `
    <script>
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    </script>`;
    }
}

/**
 * Helper function to generate HTML from rendered content
 */
export function generateHTMLFromContent(
    renderedContent: RenderedContent,
    userData: PortfolioData,
    options?: HTMLGeneratorOptions
): string {
    const generator = new HTMLTemplateGenerator(renderedContent, userData, options);
    return generator.generateHTML();
}
