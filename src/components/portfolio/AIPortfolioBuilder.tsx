/**
 * AI Portfolio Builder Component
 * 
 * Interactive AI-powered portfolio builder that guides users through
 * creating a professional LinkedIn-style portfolio step-by-step
 */

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { X, Send, Sparkles, User, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { PortfolioBuilderAI, generatePortfolioHTML } from "@/lib/ai-service";
import {
    INITIAL_PORTFOLIO_BUILDER_MESSAGE,
    PortfolioSection,
    PORTFOLIO_QUESTIONS
} from "@/lib/ai-prompts";

interface Message {
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
}

interface PortfolioData {
    headline: string;
    about: string;
    skills: string;
    experience: string;
    value: string;
    contact: string;
    name: string;
}

interface AIPortfolioBuilderProps {
    onComplete: (htmlContent: string, portfolioData: PortfolioData) => void;
    onClose: () => void;
}

export const AIPortfolioBuilder = ({ onComplete, onClose }: AIPortfolioBuilderProps) => {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content: INITIAL_PORTFOLIO_BUILDER_MESSAGE,
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [currentSection, setCurrentSection] = useState<PortfolioSection>(PortfolioSection.HEADLINE);
    const [portfolioData, setPortfolioData] = useState<PortfolioData>({
        headline: "",
        about: "",
        skills: "",
        experience: "",
        value: "",
        contact: "",
        name: ""
    });
    const [completedSections, setCompletedSections] = useState<Set<PortfolioSection>>(new Set());

    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const aiService = useRef(new PortfolioBuilderAI());

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sectionOrder: PortfolioSection[] = [
        PortfolioSection.HEADLINE,
        PortfolioSection.ABOUT,
        PortfolioSection.SKILLS,
        PortfolioSection.EXPERIENCE,
        PortfolioSection.VALUE,
        PortfolioSection.CONTACT
    ];

    const sendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            role: "user",
            content: input.trim(),
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            // Save user response to portfolio data
            const updatedData = { ...portfolioData };

            switch (currentSection) {
                case PortfolioSection.HEADLINE:
                    updatedData.headline = userMessage.content;
                    break;
                case PortfolioSection.ABOUT:
                    updatedData.about = userMessage.content;
                    break;
                case PortfolioSection.SKILLS:
                    updatedData.skills = userMessage.content;
                    break;
                case PortfolioSection.EXPERIENCE:
                    updatedData.experience = userMessage.content;
                    break;
                case PortfolioSection.VALUE:
                    updatedData.value = userMessage.content;
                    break;
                case PortfolioSection.CONTACT:
                    updatedData.contact = userMessage.content;
                    break;
            }

            setPortfolioData(updatedData);
            setCompletedSections(prev => new Set([...prev, currentSection]));

            // Get AI response
            const aiResponse = await aiService.current.sendMessage(userMessage.content);

            const assistantMessage: Message = {
                role: "assistant",
                content: aiResponse,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, assistantMessage]);

            // Move to next section
            const currentIndex = sectionOrder.indexOf(currentSection);
            if (currentIndex < sectionOrder.length - 1) {
                setCurrentSection(sectionOrder[currentIndex + 1]);
            } else {
                // All sections complete - generate portfolio
                handlePortfolioComplete(updatedData);
            }
        } catch (error) {
            console.error("AI Portfolio Builder Error:", error);
            const errorMessage: Message = {
                role: "assistant",
                content: "I apologize for the inconvenience. Let's continue with the next section. " +
                    PORTFOLIO_QUESTIONS[Object.keys(PORTFOLIO_QUESTIONS)[sectionOrder.indexOf(currentSection) + 1] as keyof typeof PORTFOLIO_QUESTIONS],
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handlePortfolioComplete = (data: PortfolioData) => {
        toast.success("Portfolio created successfully!", {
            description: "Your professional portfolio is ready for preview and editing.",
        });

        // Generate HTML
        const htmlContent = generatePortfolioHTML(data);

        // Call completion callback
        onComplete(htmlContent, data);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const getSectionLabel = (section: PortfolioSection): string => {
        const labels = {
            [PortfolioSection.HEADLINE]: "Professional Headline",
            [PortfolioSection.ABOUT]: "About / Summary",
            [PortfolioSection.SKILLS]: "Skills & Expertise",
            [PortfolioSection.EXPERIENCE]: "Experience / Projects",
            [PortfolioSection.VALUE]: "Business Value",
            [PortfolioSection.CONTACT]: "Contact & CTA"
        };
        return labels[section];
    };

    const progress = (completedSections.size / sectionOrder.length) * 100;

    return (
        <Card className="fixed inset-4 md:inset-auto md:bottom-4 md:right-4 md:w-[500px] md:h-[700px] flex flex-col shadow-2xl z-50 border-2">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-primary/10 to-primary/5">
                <div className="flex items-center gap-2 flex-1">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <div className="flex-1">
                        <h3 className="font-semibold">AI Portfolio Builder</h3>
                        <p className="text-xs text-muted-foreground">LinkedIn-Style Professional Portfolio</p>
                    </div>
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    className="hover:bg-primary/10"
                >
                    <X className="w-4 h-4" />
                </Button>
            </div>

            {/* Progress Bar */}
            <div className="px-4 pt-3 pb-2">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-muted-foreground">
                        Section {completedSections.size + 1} of {sectionOrder.length}
                    </span>
                    <span className="text-xs font-medium text-primary">
                        {Math.round(progress)}% Complete
                    </span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                    <div
                        className="bg-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Section Checklist */}
            <div className="px-4 py-2 border-b bg-muted/30">
                <div className="flex flex-wrap gap-2">
                    {sectionOrder.map((section) => (
                        <div
                            key={section}
                            className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${completedSections.has(section)
                                    ? "bg-green-100 text-green-700"
                                    : section === currentSection
                                        ? "bg-primary/10 text-primary font-medium"
                                        : "bg-secondary text-muted-foreground"
                                }`}
                        >
                            {completedSections.has(section) && (
                                <CheckCircle2 className="w-3 h-3" />
                            )}
                            <span>{getSectionLabel(section)}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                <div className="space-y-4">
                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"
                                }`}
                        >
                            {message.role === "assistant" && (
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center flex-shrink-0">
                                    <Sparkles className="w-4 h-4 text-primary-foreground" />
                                </div>
                            )}
                            <div
                                className={`max-w-[80%] rounded-lg p-3 ${message.role === "user"
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-muted"
                                    }`}
                            >
                                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                                    {message.content}
                                </p>
                                <p className="text-xs opacity-70 mt-1">
                                    {message.timestamp.toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </p>
                            </div>
                            {message.role === "user" && (
                                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                                    <User className="w-4 h-4" />
                                </div>
                            )}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex gap-3 justify-start">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center flex-shrink-0">
                                <Sparkles className="w-4 h-4 text-primary-foreground" />
                            </div>
                            <div className="bg-muted rounded-lg p-3 flex items-center gap-2">
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span className="text-sm text-muted-foreground">Processing...</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t bg-muted/30">
                <div className="flex gap-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type your response..."
                        disabled={isLoading}
                        className="flex-1"
                    />
                    <Button
                        onClick={sendMessage}
                        disabled={!input.trim() || isLoading}
                        size="icon"
                    >
                        {isLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <Send className="w-4 h-4" />
                        )}
                    </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                    Press Enter to send • Shift+Enter for new line
                </p>
            </div>
        </Card>
    );
};
