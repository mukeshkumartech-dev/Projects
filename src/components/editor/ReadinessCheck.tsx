import { useEditor } from "./EditorContext";
import { CheckCircle2, Circle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function ReadinessCheck() {
    const { resumeData } = useEditor();

    if (!resumeData) return null;

    const checks = [
        {
            id: 'headline',
            label: 'Professional Headline',
            passed: !!resumeData.personalInfo.summary && resumeData.personalInfo.summary.length > 10,
            tip: 'Add a brief professional summary.'
        },
        {
            id: 'projects',
            label: 'Work Showcase',
            passed: (resumeData.projects?.length || 0) > 0,
            tip: 'Add at least one project.'
        },
        {
            id: 'contact',
            label: 'Contact Enabled',
            passed: !!resumeData.personalInfo.email, // Simplified check
            tip: 'Ensure email is visible.'
        },
        {
            id: 'skills',
            label: 'Core Skills',
            passed: (resumeData.skills?.length || 0) >= 3,
            tip: 'List at least 3 key skills.'
        }
    ];

    const passedCount = checks.filter(c => c.passed).length;
    const progress = (passedCount / checks.length) * 100;
    const isReady = progress === 100;

    return (
        <Card className="border-none shadow-none bg-transparent">
            <CardHeader className="px-0 py-2">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <CheckCircle2 className={`w-4 h-4 ${isReady ? 'text-green-500' : 'text-muted-foreground'}`} />
                        Live Readiness
                    </CardTitle>
                    <span className="text-xs text-muted-foreground font-mono">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-1" />
            </CardHeader>
            <CardContent className="px-0 py-2 space-y-3">
                {checks.map((check) => (
                    <div key={check.id} className="flex items-start gap-3 group">
                        {check.passed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" />
                        ) : (
                            <Circle className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                        )}
                        <div className="space-y-0.5">
                            <p className={`text-xs ${check.passed ? 'text-foreground' : 'text-muted-foreground'}`}>
                                {check.label}
                            </p>
                            {!check.passed && (
                                <p className="text-[10px] text-muted-foreground/70">{check.tip}</p>
                            )}
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
