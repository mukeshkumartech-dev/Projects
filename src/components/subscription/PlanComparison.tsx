/**
 * Plan Comparison Component
 * Honest feature comparison with no manipulation
 * Clear pricing, transparent differences
 */

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, X, Sparkles, Crown, Zap } from 'lucide-react';
import { SubscriptionTier, SUBSCRIPTION_PLANS } from '@/types/subscription';
import { subscriptionService } from '@/lib/subscription-service';

interface PlanComparisonProps {
    currentTier?: SubscriptionTier;
    onSelectPlan?: (tier: SubscriptionTier) => void;
}

export function PlanComparison({ currentTier, onSelectPlan }: PlanComparisonProps) {
    const plans = Object.values(SUBSCRIPTION_PLANS);

    const getPlanIcon = (tier: SubscriptionTier) => {
        switch (tier) {
            case 'free':
                return <Zap className="w-5 h-5" />;
            case 'premium':
                return <Sparkles className="w-5 h-5" />;
            case 'diamond':
                return <Crown className="w-5 h-5" />;
        }
    };

    const handleSelectPlan = (tier: SubscriptionTier) => {
        const isAvailable = subscriptionService.isPlanAvailable(tier);
        if (isAvailable && onSelectPlan) {
            onSelectPlan(tier);
        }
    };

    return (
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {plans.map((plan) => {
                const isCurrent = currentTier === plan.tier;
                const isAvailable = plan.status === 'active';
                const isComingSoon = plan.status === 'coming_soon';

                return (
                    <Card
                        key={plan.tier}
                        className={`relative p-6 ${plan.popular ? 'border-primary border-2 shadow-lg' : ''
                            } ${!isAvailable ? 'opacity-75' : ''}`}
                    >
                        {plan.popular && (
                            <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">
                                Most Popular
                            </Badge>
                        )}

                        {isComingSoon && (
                            <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600">
                                Coming Soon
                            </Badge>
                        )}

                        <div className="text-center mb-6">
                            <div className="flex justify-center mb-3">
                                {getPlanIcon(plan.tier)}
                            </div>
                            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                            <p className="text-sm text-muted-foreground mb-4">{plan.tagline}</p>

                            <div className="mb-4">
                                <div className="flex items-baseline justify-center gap-1">
                                    <span className="text-4xl font-bold">${plan.price}</span>
                                    {plan.price > 0 && (
                                        <span className="text-muted-foreground">/{plan.interval}</span>
                                    )}
                                </div>
                            </div>

                            {isCurrent ? (
                                <Button disabled className="w-full">
                                    Current Plan
                                </Button>
                            ) : isComingSoon ? (
                                <Button variant="outline" className="w-full" disabled>
                                    Join Waitlist
                                </Button>
                            ) : (
                                <Button
                                    onClick={() => handleSelectPlan(plan.tier)}
                                    variant={plan.popular ? 'default' : 'outline'}
                                    className="w-full"
                                >
                                    {plan.tier === 'free' ? 'Get Started' : `Upgrade to ${plan.name}`}
                                </Button>
                            )}
                        </div>

                        <div className="space-y-3">
                            {plan.featureList.map((feature, index) => (
                                <div key={index} className="flex items-start gap-2 text-sm">
                                    <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>

                        {isComingSoon && (
                            <p className="text-xs text-center text-muted-foreground mt-4">
                                We're building advanced features for power users.
                            </p>
                        )}
                    </Card>
                );
            })}
        </div>
    );
}

/**
 * Feature Comparison Table
 * Detailed feature-by-feature comparison
 */

export function FeatureComparisonTable() {
    const features = [
        { name: 'Create portfolios', free: true, premium: true, diamond: true },
        { name: 'Live portfolios', free: '1', premium: 'Unlimited', diamond: 'Unlimited' },
        { name: 'Preview templates', free: true, premium: true, diamond: true },
        { name: 'Share links', free: 'Limited', premium: 'Unlimited', diamond: 'Unlimited' },
        { name: 'Advanced templates', free: false, premium: true, diamond: true },
        { name: 'Custom branding', free: false, premium: true, diamond: true },
        { name: 'Portfolio analytics', free: false, premium: true, diamond: true },
        { name: 'Priority support', free: false, premium: true, diamond: true },
        { name: 'Custom domain', free: false, premium: false, diamond: true },
        { name: 'API access', free: false, premium: false, diamond: true },
    ];

    const renderValue = (value: boolean | string) => {
        if (typeof value === 'boolean') {
            return value ? (
                <Check className="w-5 h-5 text-primary mx-auto" />
            ) : (
                <X className="w-5 h-5 text-muted-foreground mx-auto" />
            );
        }
        return <span className="text-sm">{value}</span>;
    };

    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="border-b">
                        <th className="text-left py-4 px-4">Feature</th>
                        <th className="text-center py-4 px-4">Free</th>
                        <th className="text-center py-4 px-4">Premium</th>
                        <th className="text-center py-4 px-4">Diamond</th>
                    </tr>
                </thead>
                <tbody>
                    {features.map((feature, index) => (
                        <tr key={index} className="border-b">
                            <td className="py-3 px-4 font-medium">{feature.name}</td>
                            <td className="py-3 px-4 text-center">{renderValue(feature.free)}</td>
                            <td className="py-3 px-4 text-center">{renderValue(feature.premium)}</td>
                            <td className="py-3 px-4 text-center">{renderValue(feature.diamond)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
