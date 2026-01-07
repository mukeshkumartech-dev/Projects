import { Code, Cog, Building2, Briefcase, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const CategoriesSection = () => {
    const navigate = useNavigate();

    const categories = [
        {
            icon: Code,
            name: "IT / Software",
            gradient: "from-blue-500 to-cyan-500",
            description: "Modern, tech-focused portfolios for developers and engineers",
            features: [
                "Project-first presentation",
                "GitHub integration ready",
                "Code-friendly spacing",
                "Technical credibility focus"
            ],
            templates: ["CodeCraft", "StackFlow", "DevTimeline", "ProjectHub", "TechBrand"],
            bgColor: "bg-blue-500/5",
            borderColor: "border-blue-500/20"
        },
        {
            icon: Cog,
            name: "Mechanical",
            gradient: "from-orange-500 to-amber-600",
            description: "Structured, technical layouts for mechanical engineers",
            features: [
                "CAD/project work showcase",
                "Tools and certifications",
                "Engineering precision",
                "Serious professional tone"
            ],
            templates: ["MechCore", "DesignForge", "Manufacto", "AutoMech", "EngineerX"],
            bgColor: "bg-orange-500/5",
            borderColor: "border-orange-500/20"
        },
        {
            icon: Building2,
            name: "Civil",
            gradient: "from-slate-600 to-gray-700",
            description: "Formal, trustworthy portfolios for civil engineers",
            features: [
                "Project galleries emphasis",
                "Site work documentation",
                "Conservative design",
                "Professional certifications"
            ],
            templates: ["CivilPro", "Structura", "BuildTrack", "SiteView", "InfraLead"],
            bgColor: "bg-slate-500/5",
            borderColor: "border-slate-500/20"
        },
        {
            icon: Briefcase,
            name: "Business",
            gradient: "from-indigo-600 to-purple-700",
            description: "LinkedIn-style professional portfolios for business leaders",
            features: [
                "Trust-focused hierarchy",
                "Services and value first",
                "Client testimonials",
                "Executive presence"
            ],
            templates: ["ProProfile", "ClientFirst", "BrandYou", "CorpClean", "PitchOne"],
            bgColor: "bg-indigo-500/5",
            borderColor: "border-indigo-500/20"
        }
    ];

    return (
        <section className="py-20 sm:py-32 bg-background relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6 border border-primary/20">
                            <span className="text-sm font-medium text-foreground">
                                Industry-Specific Design
                            </span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                            Portfolios That Match
                            <br />
                            <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                                Your Profession
                            </span>
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Each category has its own design language, layout structure, and professional tone.
                            No one-size-fits-all templates—only industry-accurate portfolios.
                        </p>
                    </div>

                    {/* Categories Grid - Static Default, Subtle Hover */}
                    <div className="grid md:grid-cols-2 gap-6 mb-12">
                        {categories.map((category) => {
                            const Icon = category.icon;
                            return (
                                <div
                                    key={category.name}
                                    className={`group relative overflow-hidden rounded-2xl border ${category.borderColor} ${category.bgColor} p-8 hover:-translate-y-1 hover:shadow-xl transition-all duration-500`}
                                >
                                    {/* Gradient Overlay - Subtle */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                                    {/* Soft Glass Overlay on Hover */}
                                    <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10">
                                        {/* Icon and Title */}
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center group-hover:scale-105 transition-transform duration-500`}>
                                                <Icon className="w-7 h-7 text-white" />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold">{category.name}</h3>
                                                <p className="text-sm text-muted-foreground">{category.templates.length} Templates</p>
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <p className="text-muted-foreground mb-6">
                                            {category.description}
                                        </p>

                                        {/* Features */}
                                        <div className="space-y-2 mb-6">
                                            {category.features.map((feature, idx) => (
                                                <div key={idx} className="flex items-start gap-2">
                                                    <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${category.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                                                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                        </svg>
                                                    </div>
                                                    <span className="text-sm text-foreground">{feature}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Template Names */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {category.templates.slice(0, 3).map((template) => (
                                                <span
                                                    key={template}
                                                    className="px-3 py-1 rounded-full bg-background/50 border border-border text-xs font-medium"
                                                >
                                                    {template}
                                                </span>
                                            ))}
                                            <span className="px-3 py-1 rounded-full bg-background/50 border border-border text-xs font-medium text-muted-foreground">
                                                +{category.templates.length - 3} more
                                            </span>
                                        </div>

                                        {/* View Button */}
                                        <Button
                                            variant="outline"
                                            className="w-full group/btn"
                                            onClick={() => navigate("/auth?mode=signin&redirect=/templates")}
                                        >
                                            View {category.name} Templates
                                            <ArrowRight className="ml-2 w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Bottom CTA */}
                    <div className="text-center">
                        <p className="text-muted-foreground mb-6">
                            Not sure which category fits you? Browse all templates and find your perfect match.
                        </p>
                        <Button
                            size="lg"
                            onClick={() => navigate("/auth?mode=signin&redirect=/templates")}
                            className="shadow-lg hover:shadow-xl transition-all"
                        >
                            Browse All 20 Templates
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};
