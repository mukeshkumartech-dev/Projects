/**
 * Subscription Management Page
 * Professional subscription management with honest messaging
 * No dark patterns, clear cancellation process
 */

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlanComparison, FeatureComparisonTable } from '@/components/subscription/PlanComparison';
import { SubscriptionBadge, PlanStatusMessage } from '@/components/subscription/UpgradePrompt';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SubscriptionTier, UserSubscription, SUBSCRIPTION_PLANS } from '@/types/subscription';
import { subscriptionService } from '@/lib/subscription-service';
import { CreditCard, Calendar, TrendingUp, AlertCircle } from 'lucide-react';

// Mock user subscription - replace with actual data
const mockUserSubscription: UserSubscription = {
    userId: 'user123',
    tier: 'free',
    status: 'active',
    startDate: '2024-01-01',
    autoRenew: true,
    currentLivePortfolios: 1,
    totalPortfolios: 3
};

export default function Subscription() {
    const [userSubscription, setUserSubscription] = useState<UserSubscription>(mockUserSubscription);

    const currentPlan = SUBSCRIPTION_PLANS[userSubscription.tier];
    const access = subscriptionService.getPlanFeatures(userSubscription.tier);

    const handleSelectPlan = (tier: SubscriptionTier) => {
        console.log('Selected plan:', tier);
        // Implement plan selection/upgrade logic
    };

    const handleCancelSubscription = () => {
        // Honest cancellation messaging
        const confirmed = window.confirm(
            'Are you sure you want to cancel your subscription?\n\n' +
            'Your work is safe. You can reactivate anytime.\n' +
            'Your current plan will remain active until the end of the billing period.'
        );

        if (confirmed) {
            console.log('Cancelling subscription...');
            // Implement cancellation logic
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Current Plan Overview */}
                <div>
                    <h1 className="text-3xl font-bold mb-2">Subscription</h1>
                    <p className="text-muted-foreground">
                        Manage your plan and billing information
                    </p>
                </div>

                {/* Current Plan Card */}
                <Card className="p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <h2 className="text-2xl font-bold">Current Plan</h2>
                                <SubscriptionBadge tier={userSubscription.tier} />
                            </div>
                            <p className="text-muted-foreground">{currentPlan.tagline}</p>
                        </div>
                        {userSubscription.tier !== 'free' && (
                            <div className="text-right">
                                <div className="text-2xl font-bold">${currentPlan.price}</div>
                                <div className="text-sm text-muted-foreground">per {currentPlan.interval}</div>
                            </div>
                        )}
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-6">
                        <div className="flex items-start gap-3">
                            <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
                            <div>
                                <p className="font-medium">Portfolio Status</p>
                                <PlanStatusMessage
                                    tier={userSubscription.tier}
                                    currentLiveCount={userSubscription.currentLivePortfolios}
                                    className="mt-1"
                                />
                            </div>
                        </div>

                        {userSubscription.tier !== 'free' && (
                            <>
                                <div className="flex items-start gap-3">
                                    <Calendar className="w-5 h-5 text-primary mt-0.5" />
                                    <div>
                                        <p className="font-medium">Next Billing</p>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            {new Date(userSubscription.startDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <CreditCard className="w-5 h-5 text-primary mt-0.5" />
                                    <div>
                                        <p className="font-medium">Payment Method</p>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            •••• •••• •••• 4242
                                        </p>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {userSubscription.tier === 'free' && (
                        <div className="bg-secondary/30 rounded-lg p-4 flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="font-medium mb-1">Ready to publish more?</p>
                                <p className="text-sm text-muted-foreground">
                                    Upgrade to Premium to publish unlimited portfolios and unlock advanced features.
                                </p>
                            </div>
                        </div>
                    )}

                    {userSubscription.tier !== 'free' && (
                        <div className="flex gap-3">
                            <Button variant="outline" onClick={handleCancelSubscription}>
                                Cancel Subscription
                            </Button>
                            <Button variant="outline">
                                Update Payment Method
                            </Button>
                        </div>
                    )}
                </Card>

                {/* Plans & Pricing */}
                <Tabs defaultValue="plans" className="w-full">
                    <TabsList className="grid w-full max-w-md grid-cols-2">
                        <TabsTrigger value="plans">Plans</TabsTrigger>
                        <TabsTrigger value="features">Feature Comparison</TabsTrigger>
                    </TabsList>

                    <TabsContent value="plans" className="mt-8">
                        <PlanComparison
                            currentTier={userSubscription.tier}
                            onSelectPlan={handleSelectPlan}
                        />
                    </TabsContent>

                    <TabsContent value="features" className="mt-8">
                        <Card className="p-6">
                            <h3 className="text-xl font-bold mb-6">Detailed Feature Comparison</h3>
                            <FeatureComparisonTable />
                        </Card>
                    </TabsContent>
                </Tabs>

                {/* Trust Message */}
                <Card className="p-6 bg-secondary/30">
                    <h3 className="font-bold mb-2">Your work is always safe</h3>
                    <p className="text-sm text-muted-foreground">
                        Whether you're on Free, Premium, or Diamond, your portfolios are always accessible.
                        Upgrade or downgrade anytime without losing your work.
                    </p>
                </Card>
            </div>
        </DashboardLayout>
    );
}
