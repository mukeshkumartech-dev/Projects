import { Button } from "@/components/ui/button";
import { useEditor, PerceptionMode } from "./EditorContext";
import { Briefcase, Users, User, Eye } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function PerceptionToggles() {
    const { perceptionMode, setPerceptionMode } = useEditor();

    const modes: { id: PerceptionMode; label: string; icon: React.ElementType; description: string }[] = [
        {
            id: 'standard',
            label: 'Standard',
            icon: Eye,
            description: 'Default view: All content visible.'
        },
        {
            id: 'recruiter',
            label: 'Recruiter',
            icon: Briefcase,
            description: 'Recruiter View: Highlights Experience & Skills. Compresses Projects.'
        },
        {
            id: 'client',
            label: 'Client',
            icon: Users,
            description: 'Client View: Information focused on Value & Results.'
        },
        {
            id: 'peer',
            label: 'Peer',
            icon: User,
            description: 'Peer View: Technical Details & Tools emphasis.'
        },
    ];

    return (
        <div className="flex items-center gap-2 p-1 bg-muted/30 rounded-lg border border-border/50">
            <TooltipProvider>
                {modes.map((mode) => {
                    const Icon = mode.icon;
                    const isActive = perceptionMode === mode.id;

                    return (
                        <Tooltip key={mode.id}>
                            <TooltipTrigger asChild>
                                <Button
                                    variant={isActive ? "secondary" : "ghost"}
                                    size="sm"
                                    onClick={() => setPerceptionMode(mode.id)}
                                    className={`gap-2 h-8 transition-all ${isActive ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                                >
                                    <Icon className="w-3.5 h-3.5" />
                                    <span className="hidden md:inline text-xs font-medium">{mode.label}</span>
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{mode.description}</p>
                            </TooltipContent>
                        </Tooltip>
                    );
                })}
            </TooltipProvider>
        </div>
    );
}
