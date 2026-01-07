/**
 * Complete End-to-End Example
 * Demonstrates how the same user data creates 5 completely different HTML templates
 */

import { renderContentForRole, PortfolioData } from '@/lib/content-renderer';
import { generateHTMLFromContent } from '@/lib/html-template-generator';
import { sampleUserData } from '@/lib/content-toggle-demo';

/**
 * Generate all 5 template variations from the same user data
 */
export function generateAllTemplateVariations(userData: PortfolioData) {
    const roles: Array<'A' | 'B' | 'C' | 'D' | 'E'> = ['A', 'B', 'C', 'D', 'E'];
    const templates: Record<string, string> = {};

    roles.forEach(role => {
        // Step 1: Render content based on viewpoint configuration
        const renderedContent = renderContentForRole(userData, role);

        // Step 2: Generate HTML from rendered content
        const html = generateHTMLFromContent(renderedContent, userData, {
            theme: {
                primaryColor: '#3b82f6',
                secondaryColor: '#1e40af',
                fontFamily: 'Inter, system-ui, sans-serif'
            }
        });

        templates[`role_${role}`] = html;
    });

    return templates;
}

/**
 * Example usage - Generate and save all template variations
 */
export async function demonstrateTemplateGeneration() {
    console.log('='.repeat(80));
    console.log('GENERATING 5 DIFFERENT HTML TEMPLATES FROM SAME DATA');
    console.log('='.repeat(80));
    console.log('');

    const templates = generateAllTemplateVariations(sampleUserData);

    // Show what's different in each template
    Object.entries(templates).forEach(([roleName, html]) => {
        const role = roleName.split('_')[1] as 'A' | 'B' | 'C' | 'D' | 'E';
        const roleNames = {
            A: 'RECRUITER VIEW',
            B: 'SKILL DEPTH VIEW',
            C: 'JOURNEY VIEW',
            D: 'PROOF/WORK VIEW',
            E: 'PERSONAL BRAND VIEW'
        };

        console.log(`\n${'─'.repeat(80)}`);
        console.log(`ROLE ${role}: ${roleNames[role]}`);
        console.log(`${'─'.repeat(80)}`);
        console.log(`HTML Length: ${html.length} characters`);

        // Count sections in HTML
        const sectionMatches = html.match(/<section/g);
        console.log(`Sections: ${sectionMatches ? sectionMatches.length : 0}`);

        // Check for specific content blocks
        const hasExperienceTimeline = html.includes('block-experience-timeline');
        const hasProjectsGrid = html.includes('block-projects-grid');
        const hasJourneyTimeline = html.includes('block-journey-timeline');
        const hasHeroHeadline = html.includes('hero-headline');
        const hasSkillsTools = html.includes('block-skills-tools');

        console.log(`Content Blocks:`);
        console.log(`  - Experience Timeline: ${hasExperienceTimeline ? '✓' : '✗'}`);
        console.log(`  - Projects Grid: ${hasProjectsGrid ? '✓' : '✗'}`);
        console.log(`  - Journey Timeline: ${hasJourneyTimeline ? '✓' : '✗'}`);
        console.log(`  - Hero Headline: ${hasHeroHeadline ? '✓' : '✗'}`);
        console.log(`  - Skills/Tools: ${hasSkillsTools ? '✓' : '✗'}`);
    });

    console.log('\n' + '='.repeat(80));
    console.log('KEY DIFFERENCES:');
    console.log('='.repeat(80));
    console.log('');
    console.log('Role A (Recruiter):');
    console.log('  ✓ Full experience timeline with all details');
    console.log('  ✓ Skills prominently displayed');
    console.log('  ✗ No journey timeline');
    console.log('  ✗ Projects compressed to summaries only');
    console.log('');
    console.log('Role B (Skill Depth):');
    console.log('  ✓ Expanded skills, tools, and tech stack');
    console.log('  ✓ Tech stack shown per project');
    console.log('  ✗ Experience compressed to company names only');
    console.log('  ✗ No journey or detailed narratives');
    console.log('');
    console.log('Role C (Journey):');
    console.log('  ✓ Journey timeline with milestones');
    console.log('  ✓ Detailed project narratives');
    console.log('  ✗ Skills compressed');
    console.log('  ✗ No tech stack details');
    console.log('');
    console.log('Role D (Proof):');
    console.log('  ✓ Projects grid with screenshots');
    console.log('  ✓ Outcomes and metrics highlighted');
    console.log('  ✗ No experience timeline');
    console.log('  ✗ No journey or about sections');
    console.log('');
    console.log('Role E (Brand):');
    console.log('  ✓ Hero headline treatment');
    console.log('  ✓ Only top 3 projects');
    console.log('  ✓ Awards and testimonials prominent');
    console.log('  ✗ No full experience or technical details');
    console.log('');
    console.log('='.repeat(80));

    return templates;
}

/**
 * Save generated templates to files (for testing)
 */
export function saveTemplatesToFiles(templates: Record<string, string>, outputDir: string) {
    const fs = require('fs');
    const path = require('path');

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    Object.entries(templates).forEach(([roleName, html]) => {
        const filename = `template_${roleName}.html`;
        const filepath = path.join(outputDir, filename);
        fs.writeFileSync(filepath, html, 'utf8');
        console.log(`✓ Saved: ${filename}`);
    });
}

/**
 * Compare two template HTML to show differences
 */
export function compareTemplates(htmlA: string, htmlB: string) {
    const sectionsA = (htmlA.match(/<section/g) || []).length;
    const sectionsB = (htmlB.match(/<section/g) || []).length;

    const blocksA = (htmlA.match(/class="block-/g) || []).length;
    const blocksB = (htmlB.match(/class="block-/g) || []).length;

    return {
        sectionDifference: Math.abs(sectionsA - sectionsB),
        blockDifference: Math.abs(blocksA - blocksB),
        sizeDifference: Math.abs(htmlA.length - htmlB.length),
        percentageDifferent: (Math.abs(htmlA.length - htmlB.length) / Math.max(htmlA.length, htmlB.length) * 100).toFixed(1)
    };
}
