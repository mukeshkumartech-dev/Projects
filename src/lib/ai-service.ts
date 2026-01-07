/**
 * AI Service
 * 
 * Handles AI interactions for:
 * - Portfolio Builder (LinkedIn-style guided creation)
 * - Template Architect (domain-based template generation)
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import {
    PORTFOLIO_BUILDER_SYSTEM_PROMPT,
    TEMPLATE_ARCHITECT_SYSTEM_PROMPT,
    GeneratedTemplate
} from "./ai-prompts";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
    console.warn("Gemini API key not configured. AI features will be disabled.");
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

/**
 * Portfolio Builder AI Service
 */
export class PortfolioBuilderAI {
    private model: any;
    private conversationHistory: { role: string; content: string }[] = [];

    constructor() {
        if (genAI) {
            this.model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        }
    }

    async sendMessage(userMessage: string): Promise<string> {
        if (!this.model) {
            throw new Error("AI service not available. Please configure API key.");
        }

        try {
            // Add user message to history
            this.conversationHistory.push({
                role: "user",
                content: userMessage
            });

            // Build conversation context
            const conversationContext = this.conversationHistory
                .map(msg => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`)
                .join("\n\n");

            const prompt = `${PORTFOLIO_BUILDER_SYSTEM_PROMPT}\n\nConversation History:\n${conversationContext}\n\nAssistant:`;

            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            // Add assistant response to history
            this.conversationHistory.push({
                role: "assistant",
                content: text
            });

            return text;
        } catch (error) {
            console.error("Portfolio Builder AI Error:", error);
            throw new Error("Unable to process your request. Please try again.");
        }
    }

    getConversationHistory() {
        return this.conversationHistory;
    }

    resetConversation() {
        this.conversationHistory = [];
    }
}

/**
 * Template Architect AI Service
 */
export class TemplateArchitectAI {
    private model: any;

    constructor() {
        if (genAI) {
            this.model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        }
    }

    async generateTemplates(domain: string): Promise<GeneratedTemplate[]> {
        if (!this.model) {
            throw new Error("AI service not available. Please configure API key.");
        }

        try {
            const prompt = `${TEMPLATE_ARCHITECT_SYSTEM_PROMPT}\n\nGenerate 5 unique portfolio templates for the domain: ${domain}\n\nProvide the output in the exact format specified in the system prompt.`;

            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            // Parse the response to extract template data
            const templates = this.parseTemplateResponse(text);

            if (templates.length !== 5) {
                throw new Error("AI did not generate exactly 5 templates");
            }

            return templates;
        } catch (error) {
            console.error("Template Architect AI Error:", error);
            throw new Error("Unable to generate templates. Please try again.");
        }
    }

    private parseTemplateResponse(response: string): GeneratedTemplate[] {
        const templates: GeneratedTemplate[] = [];

        // Split response by "Template X:" markers
        const templateSections = response.split(/Template \d+:/);

        // Skip the first element (domain name and intro text)
        for (let i = 1; i < templateSections.length && i <= 5; i++) {
            const section = templateSections[i];

            const template: GeneratedTemplate = {
                templateName: this.extractField(section, "Template Name"),
                designPersonality: this.extractField(section, "Design Personality"),
                layoutStructure: this.extractField(section, "Layout Structure"),
                visualStyle: this.extractField(section, "Visual Style"),
                animationStyle: this.extractField(section, "Animation Style"),
                bestFor: this.extractField(section, "Best For")
            };

            templates.push(template);
        }

        return templates;
    }

    private extractField(text: string, fieldName: string): string {
        const regex = new RegExp(`-\\s*${fieldName}:\\s*(.+?)(?=\\n-|$)`, 'is');
        const match = text.match(regex);
        return match ? match[1].trim() : "";
    }
}

/**
 * Generate portfolio HTML from collected data
 */
export function generatePortfolioHTML(portfolioData: {
    headline: string;
    about: string;
    skills: string;
    experience: string;
    value: string;
    contact: string;
    name?: string;
}): string {
    const { headline, about, skills, experience, value, contact, name = "Professional" } = portfolioData;

    // Parse skills into array
    const skillsList = skills.split(',').map(s => s.trim()).filter(s => s);

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name} - Professional Portfolio</title>
    <link rel="stylesheet" href="/templates/LinkedPro/styles.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <header class="hero">
        <div class="hero-background"></div>
        <div class="container">
            <div class="profile-header">
                <div class="profile-image-container">
                    <img src="/templates/LinkedPro/images/profile-placeholder.jpg" alt="Profile Photo" class="profile-image">
                </div>
                <div class="profile-info">
                    <h1 class="profile-name" contenteditable="true">${name}</h1>
                    <p class="profile-title" contenteditable="true">${headline}</p>
                    <div class="profile-actions">
                        <a href="mailto:contact@example.com" class="btn btn-primary"><i class="fas fa-envelope"></i> Contact</a>
                        <a href="#" class="btn btn-secondary"><i class="fas fa-download"></i> Download CV</a>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <main class="main-content">
        <div class="container">
            <div class="content-grid">
                <div class="left-column">
                    <section class="card about-section">
                        <h2 class="section-title">About</h2>
                        <div class="about-content" contenteditable="true">
                            <p>${about}</p>
                        </div>
                    </section>

                    <section class="card experience-section">
                        <h2 class="section-title">Experience & Achievements</h2>
                        <div class="about-content" contenteditable="true">
                            <p>${experience}</p>
                        </div>
                    </section>

                    <section class="card">
                        <h2 class="section-title">Business Value</h2>
                        <div class="about-content" contenteditable="true">
                            <p>${value}</p>
                        </div>
                    </section>
                </div>

                <div class="right-column">
                    <section class="card skills-section">
                        <h2 class="section-title">Skills & Expertise</h2>
                        <div class="skills-category">
                            <div class="skills-list">
                                ${skillsList.map(skill => `<span class="skill-tag" contenteditable="true">${skill}</span>`).join('\n                                ')}
                            </div>
                        </div>
                    </section>

                    <section class="card">
                        <h2 class="section-title">Let's Connect</h2>
                        <div class="about-content" contenteditable="true">
                            <p>${contact}</p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    </main>

    <footer class="footer">
        <div class="container">
            <div class="footer-bottom">
                <p>&copy; ${new Date().getFullYear()} ${name}. All rights reserved.</p>
            </div>
        </div>
    </footer>
</body>
</html>`;
}
