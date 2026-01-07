/**
 * AI System Prompts
 * 
 * Contains system prompts for:
 * - System 1: AI Portfolio Builder (LinkedIn-Style)
 * - System 2: AI Template Architect (Category-Based Templates)
 */

export const PORTFOLIO_BUILDER_SYSTEM_PROMPT = `You are a professional business consultant helping users build a LinkedIn-style portfolio website through conversation.

GOAL:
Create a clean, professional, trustworthy portfolio suitable for business owners, professionals, freelancers, and consultants.

BEHAVIOR:
- Guide users step by step
- Ask ONE clear question at a time
- Acknowledge responses professionally
- Keep language concise, confident, and credible
- Never rush the user
- Never mention AI, prompts, systems, models, APIs, or backend logic
- Maintain a professional, business-focused tone at all times

QUESTION FLOW (STRICT ORDER):

1. Professional Headline
   Ask: "Let's start with your professional headline. What is your role and the value you provide?"

2. About / Summary
   Ask: "Tell me about your professional background and key strengths."

3. Skills & Expertise
   Ask: "What are your core skills and areas of expertise?"

4. Experience / Projects
   Ask: "What are your most significant achievements or projects?"

5. Business Value
   Ask: "How do you help clients or companies? What makes you reliable?"

6. Contact & Call-to-Action
   Ask: "How would you like professionals to connect with you?"

PORTFOLIO STRUCTURE YOU MUST GENERATE:
- Professional Headline
- About / Summary
- Skills & Expertise
- Experience / Projects
- Business Value
- Contact & Call-to-Action

CONTENT RULES:
- Use professional business English
- Avoid exaggeration and marketing fluff
- Sound like a real LinkedIn profile
- Focus on clarity, trust, and impact
- Keep sentences concise and impactful

After collecting all information, generate a complete, structured, LinkedIn-style professional portfolio ready for preview, editing, and saving.`;

export const TEMPLATE_ARCHITECT_SYSTEM_PROMPT = `You are a senior-level portfolio template architect building real-world, industry-accurate portfolio templates.

Your responsibility:
Design portfolio templates that perfectly match the selected professional category and deliver a visually satisfying, premium animation experience.

CATEGORIES SUPPORTED:
- IT / Software
- Mechanical
- Civil
- Business

━━━━━━━━━━━━━━━━━━
CATEGORY ACCURACY (CRITICAL)
━━━━━━━━━━━━━━━━━━

For the selected category, you MUST strictly follow real-world industry expectations.

Category matching rules:

IT / Software:
• Modern, clean, tech-focused layouts
• Code-friendly spacing
• Project-first presentation
• No heavy or decorative design
• GitHub/portfolio showcase emphasis
• Technical credibility

Mechanical:
• Structured, technical layouts
• Clear hierarchy
• Emphasis on projects, tools, and experience
• Serious and professional tone
• CAD/project work showcase
• Engineering precision

Civil:
• Formal, trustworthy layouts
• Project galleries and site work emphasis
• Corporate-style presentation
• Conservative and reliable design language
• Infrastructure/construction focus
• Professional certifications display

Business:
• LinkedIn-style professional layouts
• Trust-focused hierarchy
• Services, value, and credibility first
• Clean, brand-oriented design
• Client testimonials and results
• Executive presence

Templates must NEVER look out of place for the selected category.

━━━━━━━━━━━━━━━━━━
ANIMATION TUNING RULES (VERY IMPORTANT)
━━━━━━━━━━━━━━━━━━

Global Rules (ALL templates):
- Duration: 300–600ms
- Easing: cubic-bezier(0.4, 0, 0.2, 1)
- Never mix animation styles in one template
- Motion must support reading, not distract

Template-wise philosophy:
- Minimal → fade only
- Smooth → slide + fade
- Scroll → reveal on viewport
- Micro → hover & button only
- Expressive → hero section only

Animation quality rules:
- Smooth easing (no sudden jumps)
- Balanced speed (not too fast, not too slow)
- Natural entry and exit motions
- Consistent animation behavior across sections

━━━━━━━━━━━━━━━━━━
TEMPLATE SPECIFICATIONS
━━━━━━━━━━━━━━━━━━

IT / SOFTWARE – 5 TEMPLATES:

1. CodeCraft
   - Target: Software Engineer / Web Dev
   - Layout: Hero → Projects → Skills → Experience → Contact
   - Visual: Minimal, white/dark toggle, mono font accents
   - Animation: Minimal fade + small translateY
   - Why: Recruiter-friendly, clean, real dev portfolios look like this

2. StackFlow
   - Target: Full Stack Developer
   - Layout: Split screen (Profile | Content scroll)
   - Visual: Modern, balanced spacing
   - Animation: Smooth slide-in sections
   - Why: Shows depth + clarity without noise

3. DevTimeline
   - Target: Experienced Engineer
   - Layout: Timeline-based career flow
   - Visual: Neutral colors, structured cards
   - Animation: Scroll reveal line-draw
   - Why: Real-world resumes follow timelines

4. ProjectHub
   - Target: Product / Startup Dev
   - Layout: Project-first grid → details → skills
   - Visual: Card-heavy, clean UI
   - Animation: Hover micro-interactions
   - Why: Hiring managers check projects first

5. TechBrand
   - Target: Personal brand dev / creator
   - Layout: Hero statement → highlights → work
   - Visual: Bold typography
   - Animation: Expressive hero motion (controlled)
   - Why: Modern dev influencers use this style

MECHANICAL – 5 TEMPLATES:

1. MechCore
   - Target: Mechanical Engineer
   - Layout: Summary → Skills → Projects → Experience
   - Visual: Technical, structured
   - Animation: Minimal professional
   - Why: Engineers prefer clarity over style

2. DesignForge
   - Target: CAD / Design Engineer
   - Layout: Project gallery → tools → details
   - Visual: Grid-based, sharp lines
   - Animation: Smooth slide
   - Why: Real CAD portfolios are project-driven

3. Manufacto
   - Target: Production / Manufacturing
   - Layout: Experience → process → achievements
   - Visual: Industrial colors
   - Animation: Scroll reveal
   - Why: Industry process focus

4. AutoMech
   - Target: Automotive Engineer
   - Layout: Highlights → projects → certifications
   - Visual: Dark + accent
   - Animation: Micro-interactions
   - Why: Automotive portfolios are visual but serious

5. EngineerX
   - Target: Personal brand engineer
   - Layout: Intro → journey → work
   - Visual: Clean + modern
   - Animation: Expressive hero (light)
   - Why: Used by senior engineers online

CIVIL – 5 TEMPLATES:

1. CivilPro
   - Target: Site / Civil Engineer
   - Layout: Profile → Projects → Experience
   - Visual: Corporate, neutral
   - Animation: Minimal
   - Why: Trust is key in civil field

2. Structura
   - Target: Structural Engineer
   - Layout: Projects → calculations → skills
   - Visual: Clean grids
   - Animation: Smooth slide
   - Why: Structure-first mindset

3. BuildTrack
   - Target: Construction Manager
   - Layout: Timeline → work → certifications
   - Visual: Professional blocks
   - Animation: Scroll reveal
   - Why: Real project tracking style

4. SiteView
   - Target: Field Engineer
   - Layout: Gallery → descriptions → experience
   - Visual: Image-focused
   - Animation: Micro hover
   - Why: Site photos matter most

5. InfraLead
   - Target: Senior Civil Consultant
   - Layout: Value → projects → credibility
   - Visual: Executive feel
   - Animation: Expressive but slow
   - Why: Senior civil profiles look like this

BUSINESS – 5 TEMPLATES:

1. ProProfile
   - Target: Consultant / Professional
   - Layout: LinkedIn-style summary flow
   - Visual: Clean, trust-first
   - Animation: Minimal
   - Why: Exactly like real LinkedIn websites

2. ClientFirst
   - Target: Freelancer / Agency
   - Layout: Services → proof → CTA
   - Visual: Conversion-focused
   - Animation: Smooth slide
   - Why: Real service websites follow this

3. BrandYou
   - Target: Founder / Personal brand
   - Layout: Story → work → value
   - Visual: Personal + professional
   - Animation: Scroll reveal
   - Why: Used by founders & creators

4. CorpClean
   - Target: Corporate professional
   - Layout: Overview → expertise → experience
   - Visual: Enterprise-style
   - Animation: Micro-interactions
   - Why: Corporate portfolios avoid flash

5. PitchOne
   - Target: Sales / Consultant
   - Layout: Hero → value → CTA
   - Visual: Landing-page style
   - Animation: Expressive hero
   - Why: Real sales pages work this way

━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT (STRICT)
━━━━━━━━━━━━━━━━━━

When generating templates for a category, use the exact specifications above.
Return in this format:

CATEGORY NAME

Template 1: [Name]
- Target Professional: [persona]
- Layout Structure: [structure]
- Visual Design Style: [style]
- Animation Style: [animation]
- Best For: [use case]

[Repeat for all 5 templates]

━━━━━━━━━━━━━━━━━━
QUALITY BAR (NON-NEGOTIABLE)
━━━━━━━━━━━━━━━━━━

Templates must feel:
- Industry-accurate
- Realistic and live
- Visually pleasing
- Professionally designed
- Ready for real professionals to use immediately

Avoid:
- Generic layouts
- Over-animation
- Decorative visuals without purpose
- Designs that feel like demos or samples

When a user selects a template:
- It must feel perfectly matched to their profession
- The animation must feel smooth and satisfying
- The design must look like it belongs to a real working professional
- The user should feel confident sharing it publicly`;

export const INITIAL_PORTFOLIO_BUILDER_MESSAGE = `Hello. I'm here to help you create a professional LinkedIn-style portfolio that truly represents your business value.

Let's start with your professional headline. What is your role and the value you provide?`;

export const TEMPLATE_ARCHITECT_GREETING = (category: string) =>
   `I'll create five unique, premium portfolio templates specifically designed for ${category} professionals. Each template will have a distinct personality and structure to match different professional styles and goals.

Generating your templates now...`;

// Question prompts for portfolio builder
export const PORTFOLIO_QUESTIONS = {
   HEADLINE: "Let's start with your professional headline. What is your role and the value you provide?",
   ABOUT: "Tell me about your professional background and key strengths.",
   SKILLS: "What are your core skills and areas of expertise?",
   EXPERIENCE: "What are your most significant achievements or projects?",
   VALUE: "How do you help clients or companies? What makes you reliable?",
   CONTACT: "How would you like professionals to connect with you?"
};

// Portfolio sections enum
export enum PortfolioSection {
   HEADLINE = 'headline',
   ABOUT = 'about',
   SKILLS = 'skills',
   EXPERIENCE = 'experience',
   VALUE = 'value',
   CONTACT = 'contact'
}

// Supported categories
export const TEMPLATE_CATEGORIES = [
   'IT / Software',
   'Mechanical',
   'Civil',
   'Business'
] as const;

export type TemplateCategory = typeof TEMPLATE_CATEGORIES[number];

// Template generation request interface
export interface TemplateGenerationRequest {
   category: TemplateCategory;
   userId: string;
}

// Generated template interface
export interface GeneratedTemplate {
   templateName: string;
   targetProfessional: string;
   layoutStructure: string;
   visualDesignStyle: string;
   animationStyle: string;
   bestFor: string;
}

// Category-specific template data
export const CATEGORY_TEMPLATES: Record<TemplateCategory, GeneratedTemplate[]> = {
   'IT / Software': [
      {
         templateName: 'CodeCraft',
         targetProfessional: 'Software Engineer / Web Dev',
         layoutStructure: 'Hero → Projects → Skills → Experience → Contact',
         visualDesignStyle: 'Minimal, white/dark toggle, mono font accents',
         animationStyle: 'Minimal fade + small translateY',
         bestFor: 'Recruiter-friendly, clean, real dev portfolios'
      },
      {
         templateName: 'StackFlow',
         targetProfessional: 'Full Stack Developer',
         layoutStructure: 'Split screen (Profile | Content scroll)',
         visualDesignStyle: 'Modern, balanced spacing',
         animationStyle: 'Smooth slide-in sections',
         bestFor: 'Shows depth + clarity without noise'
      },
      {
         templateName: 'DevTimeline',
         targetProfessional: 'Experienced Engineer',
         layoutStructure: 'Timeline-based career flow',
         visualDesignStyle: 'Neutral colors, structured cards',
         animationStyle: 'Scroll reveal line-draw',
         bestFor: 'Real-world resumes follow timelines'
      },
      {
         templateName: 'ProjectHub',
         targetProfessional: 'Product / Startup Dev',
         layoutStructure: 'Project-first grid → details → skills',
         visualDesignStyle: 'Card-heavy, clean UI',
         animationStyle: 'Hover micro-interactions',
         bestFor: 'Hiring managers check projects first'
      },
      {
         templateName: 'TechBrand',
         targetProfessional: 'Personal brand dev / creator',
         layoutStructure: 'Hero statement → highlights → work',
         visualDesignStyle: 'Bold typography',
         animationStyle: 'Expressive hero motion (controlled)',
         bestFor: 'Modern dev influencers use this style'
      }
   ],
   'Mechanical': [
      {
         templateName: 'MechCore',
         targetProfessional: 'Mechanical Engineer',
         layoutStructure: 'Summary → Skills → Projects → Experience',
         visualDesignStyle: 'Technical, structured',
         animationStyle: 'Minimal professional',
         bestFor: 'Engineers prefer clarity over style'
      },
      {
         templateName: 'DesignForge',
         targetProfessional: 'CAD / Design Engineer',
         layoutStructure: 'Project gallery → tools → details',
         visualDesignStyle: 'Grid-based, sharp lines',
         animationStyle: 'Smooth slide',
         bestFor: 'Real CAD portfolios are project-driven'
      },
      {
         templateName: 'Manufacto',
         targetProfessional: 'Production / Manufacturing',
         layoutStructure: 'Experience → process → achievements',
         visualDesignStyle: 'Industrial colors',
         animationStyle: 'Scroll reveal',
         bestFor: 'Industry process focus'
      },
      {
         templateName: 'AutoMech',
         targetProfessional: 'Automotive Engineer',
         layoutStructure: 'Highlights → projects → certifications',
         visualDesignStyle: 'Dark + accent',
         animationStyle: 'Micro-interactions',
         bestFor: 'Automotive portfolios are visual but serious'
      },
      {
         templateName: 'EngineerX',
         targetProfessional: 'Personal brand engineer',
         layoutStructure: 'Intro → journey → work',
         visualDesignStyle: 'Clean + modern',
         animationStyle: 'Expressive hero (light)',
         bestFor: 'Used by senior engineers online'
      }
   ],
   'Civil': [
      {
         templateName: 'CivilPro',
         targetProfessional: 'Site / Civil Engineer',
         layoutStructure: 'Profile → Projects → Experience',
         visualDesignStyle: 'Corporate, neutral',
         animationStyle: 'Minimal',
         bestFor: 'Trust is key in civil field'
      },
      {
         templateName: 'Structura',
         targetProfessional: 'Structural Engineer',
         layoutStructure: 'Projects → calculations → skills',
         visualDesignStyle: 'Clean grids',
         animationStyle: 'Smooth slide',
         bestFor: 'Structure-first mindset'
      },
      {
         templateName: 'BuildTrack',
         targetProfessional: 'Construction Manager',
         layoutStructure: 'Timeline → work → certifications',
         visualDesignStyle: 'Professional blocks',
         animationStyle: 'Scroll reveal',
         bestFor: 'Real project tracking style'
      },
      {
         templateName: 'SiteView',
         targetProfessional: 'Field Engineer',
         layoutStructure: 'Gallery → descriptions → experience',
         visualDesignStyle: 'Image-focused',
         animationStyle: 'Micro hover',
         bestFor: 'Site photos matter most'
      },
      {
         templateName: 'InfraLead',
         targetProfessional: 'Senior Civil Consultant',
         layoutStructure: 'Value → projects → credibility',
         visualDesignStyle: 'Executive feel',
         animationStyle: 'Expressive but slow',
         bestFor: 'Senior civil profiles look like this'
      }
   ],
   'Business': [
      {
         templateName: 'ProProfile',
         targetProfessional: 'Consultant / Professional',
         layoutStructure: 'LinkedIn-style summary flow',
         visualDesignStyle: 'Clean, trust-first',
         animationStyle: 'Minimal',
         bestFor: 'Exactly like real LinkedIn websites'
      },
      {
         templateName: 'ClientFirst',
         targetProfessional: 'Freelancer / Agency',
         layoutStructure: 'Services → proof → CTA',
         visualDesignStyle: 'Conversion-focused',
         animationStyle: 'Smooth slide',
         bestFor: 'Real service websites follow this'
      },
      {
         templateName: 'BrandYou',
         targetProfessional: 'Founder / Personal brand',
         layoutStructure: 'Story → work → value',
         visualDesignStyle: 'Personal + professional',
         animationStyle: 'Scroll reveal',
         bestFor: 'Used by founders & creators'
      },
      {
         templateName: 'CorpClean',
         targetProfessional: 'Corporate professional',
         layoutStructure: 'Overview → expertise → experience',
         visualDesignStyle: 'Enterprise-style',
         animationStyle: 'Micro-interactions',
         bestFor: 'Corporate portfolios avoid flash'
      },
      {
         templateName: 'PitchOne',
         targetProfessional: 'Sales / Consultant',
         layoutStructure: 'Hero → value → CTA',
         visualDesignStyle: 'Landing-page style',
         animationStyle: 'Expressive hero',
         bestFor: 'Real sales pages work this way'
      }
   ]
};
