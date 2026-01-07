/**
 * Upgrade Prompt Component
 * Calm, professional messaging - never aggressive
 * Appears only at moment of intent
 * Always dismissible
 */

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Sparkles } from 'lucide-react';
import { SubscriptionTier, SUBSCRIPTION_PLANS } from '@/types/subscription';
import { subscriptionService } from '@/lib/subscription-service';

interface UpgradePromptProps {
    open: boolean;
    onClose: () => void;
    action: 'publish' | 'share' | 'customize' | 'analytics';
    currentTier: SubscriptionTier;
    onUpgrade?: () => void;
}

export function UpgradePrompt({
    open,
    onClose,
    action,
    currentTier,
    onUpgrade
}: UpgradePromptProps) {
    const context = subscriptionService.getUpgradeContext(action, currentTier);
    const targetPlan = SUBSCRIPTION_PLANS[context.requiredTier];
    const benefits = subscriptionService.getUpgradeBenefits(currentTier, context.requiredTier);

    const handleUpgrade = () => {
        if (onUpgrade) {
            onUpgrade();
        }
        onClose();
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <DialogTitle className="text-xl">Upgrade to {targetPlan.name}</DialogTitle>
                    </div>
                    <DialogDescription className="text-base whitespace-pre-line">
                        {context.calmMessage}
                    </DialogDescription>
                </DialogHeader>

                {benefits.length > 0 && (
                    <div className="py-4">
                        <p className="text-sm font-medium mb-3">What you'll get:</p>
                        <ul className="space-y-2">
                            {benefits.map((benefit, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm">
                                    <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="bg-secondary/30 rounded-lg p-4">
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold">${targetPlan.price}</span>
                        <span className="text-muted-foreground">/{targetPlan.interval}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{targetPlan.tagline}</p>
                </div>

                <DialogFooter className="flex-col sm:flex-row gap-2">
                    <Button variant="outline" onClick={onClose} className="w-full sm:w-auto">
                        Maybe Later
                    </Button>
                    <Button onClick={handleUpgrade} className="w-full sm:w-auto">
                        Upgrade to {targetPlan.name}
                    </Button>
                </DialogFooter>

                <p className="text-xs text-center text-muted-foreground mt-2">
                    Your work is safe. Upgrade when you're ready.
                </p>
            </DialogContent>
        </Dialog>
    );
}

/**
 * Subscription Badge Component
 * Shows current plan with calm, professional styling
 */

interface SubscriptionBadgeProps {
    tier: SubscriptionTier;
    className?: string;
}

export function SubscriptionBadge({ tier, className }: SubscriptionBadgeProps) {
    const plan = SUBSCRIPTION_PLANS[tier];
    const displayName = subscriptionService.getPlanDisplayName(tier);

    const variants: Record<SubscriptionTier, string> = {
        free: 'bg-secondary text-secondary-foreground',
        premium: 'bg-primary text-primary-foreground',
        diamond: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
    };

    return (
        <Badge className={`${variants[tier]} ${className || ''}`}>
            {displayName}
        </Badge>
    );
}

/**
 * Plan Status Message Component
 * Shows live portfolio count with calm messaging
 */

interface PlanStatusMessageProps {
    tier: SubscriptionTier;
    currentLiveCount: number;
    className?: string;
}

export function PlanStatusMessage({ tier, currentLiveCount, className }: PlanStatusMessageProps) {
    const message = subscriptionService.getStatusMessage(tier, currentLiveCount);
    const remaining = subscriptionService.getRemainingSlots(tier, currentLiveCount);

    return (
        <div className={`text-sm ${className || ''}`}>
            <p className="text-muted-foreground">{message}</p>
            {remaining === 0 && tier === 'free' && (
                <p className="text-xs text-muted-foreground mt-1">
                    To publish more, consider upgrading to Premium.
                </p>
            )}
        </div>
    );
}
