/**
 * Content Toggle Logic - Example Usage & Testing
 * Demonstrates how the same user data creates different stories across template roles
 */

import { renderContentForRole, PortfolioData } from '@/lib/content-renderer';
import { getViewpointByRole } from '@/config/template-viewpoints';

// Sample user data - this stays the SAME across all templates
const sampleUserData: PortfolioData = {
    name: 'Alex Johnson',
    title: 'Senior Software Engineer',
    headline: 'Full-Stack Developer Building Scalable Web Applications',
    valueStatement: 'I transform complex business problems into elegant, user-friendly solutions that drive growth and efficiency.',
    aboutSummary: 'Experienced software engineer with 8+ years building web applications. Specialized in React, Node.js, and cloud architecture.',
    aboutDetailed: 'My journey in software development began with a fascination for solving puzzles. Over the past 8 years, I\'ve evolved from a junior developer writing basic scripts to a senior engineer architecting systems that serve millions of users. I believe in writing clean, maintainable code and mentoring the next generation of developers.',

    email: 'alex.johnson@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',

    skillsPrimary: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Docker', 'GraphQL', 'Redis'],
    skillsSecondary: ['Python', 'MongoDB', 'Kubernetes', 'CI/CD', 'Microservices'],
    tools: ['VS Code', 'Git', 'Figma', 'Postman', 'Jira', 'Slack'],
    certifications: [
        { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', date: '2023' },
        { name: 'Professional Scrum Master I', issuer: 'Scrum.org', date: '2022' }
    ],
    languages: ['JavaScript', 'TypeScript', 'Python', 'SQL'],

    experience: [
        {
            company: 'TechCorp Inc.',
            role: 'Senior Software Engineer',
            startDate: '2021',
            endDate: 'Present',
            responsibilities: [
                'Lead development of customer-facing web applications',
                'Architect scalable backend services using Node.js and AWS',
                'Mentor junior developers and conduct code reviews'
            ],
            achievements: [
                'Reduced API response time by 60% through optimization',
                'Led migration to microservices architecture'
            ],
            impact: 'Improved system performance and team productivity, enabling the company to scale from 10K to 1M users'
        },
        {
            company: 'StartupXYZ',
            role: 'Full Stack Developer',
            startDate: '2018',
            endDate: '2021',
            responsibilities: [
                'Built and maintained React-based SaaS platform',
                'Developed RESTful APIs and database schemas',
                'Collaborated with designers on UI/UX improvements'
            ],
            achievements: [
                'Shipped 3 major product features that increased user engagement by 40%',
                'Implemented automated testing, reducing bugs by 50%'
            ],
            impact: 'Helped the startup achieve product-market fit and secure Series A funding'
        },
        {
            company: 'WebAgency Co.',
            role: 'Junior Developer',
            startDate: '2016',
            endDate: '2018',
            responsibilities: [
                'Developed client websites using HTML, CSS, and JavaScript',
                'Fixed bugs and implemented new features',
                'Participated in agile development process'
            ],
            achievements: [
                'Delivered 15+ client projects on time and within budget'
            ],
            impact: 'Learned the fundamentals of web development and professional software practices'
        }
    ],

    projects: [
        {
            name: 'E-Commerce Platform',
            description: 'Built a scalable e-commerce platform handling 100K+ daily transactions',
            detailedDescription: 'Led the development of a modern e-commerce platform from the ground up. The system handles inventory management, payment processing, order fulfillment, and customer analytics. We chose a microservices architecture to ensure scalability and maintainability as the business grew.',
            techStack: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS Lambda', 'Stripe API'],
            outcomes: [
                'Processed $5M+ in transactions in first year',
                'Achieved 99.9% uptime',
                'Reduced checkout time by 40%'
            ],
            screenshots: ['/projects/ecommerce-1.png', '/projects/ecommerce-2.png'],
            link: 'https://example-ecommerce.com'
        },
        {
            name: 'Real-Time Analytics Dashboard',
            description: 'Created a real-time analytics dashboard for business intelligence',
            detailedDescription: 'Designed and implemented a real-time analytics dashboard that processes millions of events per day. The system provides business stakeholders with instant insights into user behavior, sales trends, and system performance.',
            techStack: ['React', 'D3.js', 'WebSockets', 'Node.js', 'ClickHouse', 'Kafka'],
            outcomes: [
                'Reduced decision-making time from days to minutes',
                'Enabled data-driven product decisions',
                'Processed 10M+ events daily'
            ],
            screenshots: ['/projects/analytics-1.png'],
            link: 'https://analytics.example.com'
        },
        {
            name: 'Mobile-First Social App',
            description: 'Developed a mobile-first social networking application',
            detailedDescription: 'Built a social networking app focused on local community connections. The app features real-time messaging, event planning, and location-based discovery.',
            techStack: ['React Native', 'Firebase', 'Node.js', 'MongoDB', 'Socket.io'],
            outcomes: [
                'Reached 50K+ active users in 6 months',
                'Featured in App Store "New Apps We Love"'
            ],
            screenshots: ['/projects/social-1.png', '/projects/social-2.png', '/projects/social-3.png']
        }
    ],

    milestones: [
        { date: '2016', title: 'Started Career', description: 'Joined WebAgency as Junior Developer' },
        { date: '2018', title: 'First Promotion', description: 'Promoted to Full Stack Developer at StartupXYZ' },
        { date: '2020', title: 'Technical Lead', description: 'Led first major project independently' },
        { date: '2021', title: 'Senior Engineer', description: 'Joined TechCorp as Senior Software Engineer' },
        { date: '2023', title: 'AWS Certified', description: 'Achieved AWS Solutions Architect certification' }
    ],

    transitions: [
        {
            from: 'WebAgency Co.',
            to: 'StartupXYZ',
            reason: 'Wanted to work on a product rather than client projects, and learn from a fast-paced startup environment'
        },
        {
            from: 'StartupXYZ',
            to: 'TechCorp Inc.',
            reason: 'Sought opportunity to work at scale and mentor other developers in a larger engineering organization'
        }
    ],

    metrics: [
        { label: 'Years Experience', value: '8+' },
        { label: 'Projects Delivered', value: '25+' },
        { label: 'Team Members Mentored', value: '12' },
        { label: 'Code Reviews Conducted', value: '500+' }
    ],

    testimonials: [
        {
            text: 'Alex is one of the most talented engineers I\'ve worked with. Their ability to break down complex problems and mentor junior developers is exceptional.',
            author: 'Sarah Chen',
            role: 'Engineering Manager, TechCorp'
        },
        {
            text: 'Working with Alex was a game-changer for our startup. They delivered high-quality code on tight deadlines and helped us scale our infrastructure.',
            author: 'Mike Rodriguez',
            role: 'CTO, StartupXYZ'
        }
    ],

    awards: [
        { name: 'Employee of the Year', issuer: 'TechCorp Inc.', date: '2023' },
        { name: 'Hackathon Winner', issuer: 'StartupXYZ', date: '2019' }
    ],

    ctaPrimary: { text: 'Get in Touch', link: '/contact' },
    ctaSecondary: { text: 'View Resume', link: '/resume.pdf' },
    socialLinks: [
        { platform: 'GitHub', url: 'https://github.com/alexjohnson' },
        { platform: 'LinkedIn', url: 'https://linkedin.com/in/alexjohnson' },
        { platform: 'Twitter', url: 'https://twitter.com/alexjohnson' }
    ],
    availability: 'Open to new opportunities'
};

/**
 * Demonstrates how each template role creates a different story
 */
export function demonstrateContentToggleLogic() {
    console.log('='.repeat(80));
    console.log('CONTENT TOGGLE LOGIC DEMONSTRATION');
    console.log('Same User Data → 5 Different Stories');
    console.log('='.repeat(80));
    console.log('');

    const roles: Array<'A' | 'B' | 'C' | 'D' | 'E'> = ['A', 'B', 'C', 'D', 'E'];

    roles.forEach(role => {
        const viewpoint = getViewpointByRole(role);
        const rendered = renderContentForRole(sampleUserData, role);

        console.log(`\n${'─'.repeat(80)}`);
        console.log(`ROLE ${role}: ${viewpoint.viewpoint.toUpperCase()} VIEW`);
        console.log(`Question: "${viewpoint.question}"`);
        console.log(`Priority: ${viewpoint.priority.join(' > ')}`);
        console.log(`${'─'.repeat(80)}`);

        console.log(`\nVisible Blocks: ${rendered.metadata.visibleBlocks}`);
        console.log(`Hidden Blocks: ${rendered.metadata.hiddenBlocks}`);
        console.log(`Total Blocks: ${rendered.metadata.totalBlocks}`);

        console.log(`\nSection Order:`);
        rendered.sections.forEach((section, index) => {
            console.log(`  ${index + 1}. ${section.name} (${section.blocks.length} blocks)`);
            section.blocks.forEach(block => {
                const emphasisLabel = block.emphasis === 'normal' ? '' : ` [${block.emphasis.toUpperCase()}]`;
                console.log(`     - ${block.type}${emphasisLabel}`);
            });
        });

        console.log('');
    });

    console.log('='.repeat(80));
    console.log('KEY DIFFERENCES:');
    console.log('='.repeat(80));
    console.log('');
    console.log('Role A (Recruiter): Shows full experience timeline, compresses projects');
    console.log('Role B (Skill Depth): Expands skills/tools, hides experience details');
    console.log('Role C (Journey): Shows career progression, hides technical details');
    console.log('Role D (Proof): Focuses on project outcomes, hides experience timeline');
    console.log('Role E (Brand): Hero headline, only top highlights, strong CTA');
    console.log('');
    console.log('='.repeat(80));
}

// Export for testing
export { sampleUserData };
