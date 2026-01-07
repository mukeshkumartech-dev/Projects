import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Copy, Eye, Check } from "lucide-react";
import { toast } from "@/hooks/use-toast";

type ShareMode = 'standard' | 'recruiter' | 'client' | 'peer';

interface ShareModalProps {
    portfolioId: string;
    isOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    trigger?: React.ReactNode;
}

export function ShareModal({ portfolioId, trigger }: ShareModalProps) {
    const [mode, setMode] = useState<ShareMode>('standard');
    const [copied, setCopied] = useState(false);

    const baseUrl = `${window.location.origin}/preview/${portfolioId}`;
    const shareUrl = mode === 'standard' ? baseUrl : `${baseUrl}?mode=${mode}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        toast({
            title: "Link Copied",
            description: `Share link for ${mode} view copied to clipboard.`,
        });
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                {trigger || <Button variant="outline" size="sm">Share</Button>}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Share Portfolio</DialogTitle>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    <div className="space-y-4">
                        <Label>Select View Mode</Label>
                        <div className="grid grid-cols-2 gap-2">
                            <Button
                                variant={mode === 'standard' ? 'default' : 'outline'}
                                onClick={() => setMode('standard')}
                                className="justify-start"
                            >
                                <Eye className="w-4 h-4 mr-2" />
                                Standard
                            </Button>
                            <Button
                                variant={mode === 'recruiter' ? 'default' : 'outline'}
                                onClick={() => setMode('recruiter')}
                                className="justify-start"
                            >
                                Recruiter View
                            </Button>
                            <Button
                                variant={mode === 'client' ? 'default' : 'outline'}
                                onClick={() => setMode('client')}
                                className="justify-start"
                            >
                                Client View
                            </Button>
                            <Button
                                variant={mode === 'peer' ? 'default' : 'outline'}
                                onClick={() => setMode('peer')}
                                className="justify-start"
                            >
                                Peer View
                            </Button>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        <div className="grid flex-1 gap-2">
                            <Label htmlFor="link" className="sr-only">
                                Link
                            </Label>
                            <div className="p-2 bg-slate-100 rounded border border-slate-200 text-xs font-mono break-all">
                                {shareUrl}
                            </div>
                        </div>
                        <Button size="sm" onClick={handleCopy} className="px-3">
                            <span className="sr-only">Copy</span>
                            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        </Button>
                    </div>

                    <p className="text-xs text-slate-500">
                        {mode === 'recruiter' && "Highlights experience and skills. Compresses project details."}
                        {mode === 'client' && "Focuses on results, testimonials, and high-level project overviews."}
                        {mode === 'peer' && "Shows technical details, stack used, and code snippets."}
                        {mode === 'standard' && "The default full view of your portfolio."}
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    );
}
