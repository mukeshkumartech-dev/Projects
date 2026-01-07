/**
 * Subscription Service
 * Access control logic with honest, professional messaging
 * No dark patterns, no pressure tactics
 */

import {
    SubscriptionTier,
    UserSubscription,
    SubscriptionFeatures,
    UpgradeContext,
    SUBSCRIPTION_PLANS
} from '@/types/subscription';

export class SubscriptionService {
    /**
     * Check if user can publish a portfolio
     */
    canPublishPortfolio(userTier: SubscriptionTier, currentLiveCount: number): boolean {
        const plan = SUBSCRIPTION_PLANS[userTier];
        const maxLive = plan.features.maxLivePortfolios;

        // -1 means unlimited
        if (maxLive === -1) return true;

        return currentLiveCount < maxLive;
    }

    /**
     * Check if user can share portfolio links
     */
    canSharePortfolio(userTier: SubscriptionTier, currentLiveCount: number): boolean {
        const plan = SUBSCRIPTION_PLANS[userTier];

        // Can always share if within live portfolio limit
        if (!plan.features.canShareLinks) return false;

        return this.canPublishPortfolio(userTier, currentLiveCount);
    }

    /**
     * Check if user can access advanced templates
     */
    canUseAdvancedTemplates(userTier: SubscriptionTier): boolean {
        return SUBSCRIPTION_PLANS[userTier].features.advancedTemplates;
    }

    /**
     * Get plan features for a tier
     */
    getPlanFeatures(tier: SubscriptionTier): SubscriptionFeatures {
        return SUBSCRIPTION_PLANS[tier].features;
    }

    /**
     * Get upgrade context with calm messaging
     * NEVER aggressive, NEVER urgent
     */
    getUpgradeContext(
        action: 'publish' | 'share' | 'customize' | 'analytics',
        currentTier: SubscriptionTier,
        currentLiveCount?: number
    ): UpgradeContext {
        const contexts: Record<string, UpgradeContext> = {
            publish: {
                action: 'publish',
                currentTier,
                requiredTier: 'premium',
                reason: 'Publishing multiple portfolios',
                calmMessage: currentTier === 'free'
                    ? 'You can keep one portfolio live on the Free plan.\n\nTo publish and manage multiple portfolios, upgrade to Premium.'
                    : 'This feature is available on the Premium plan.'
            },
            share: {
                action: 'share',
                currentTier,
                requiredTier: 'premium',
                reason: 'Sharing portfolio links',
                calmMessage: 'Sharing and publishing portfolios is available on the Premium plan.\n\nUpgrade when you\'re ready to share your work with the world.'
            },
            customize: {
                action: 'customize',
                currentTier,
                requiredTier: 'premium',
                reason: 'Custom branding',
                calmMessage: 'Custom branding is available on the Premium plan.\n\nUpgrade to make your portfolio truly yours.'
            },
            analytics: {
                action: 'analytics',
                currentTier,
                requiredTier: 'premium',
                reason: 'Portfolio analytics',
                calmMessage: 'Portfolio analytics are available on the Premium plan.\n\nUpgrade to see how your portfolio performs.'
            }
        };

        return contexts[action];
    }

    /**
     * Get remaining portfolio slots
     */
    getRemainingSlots(userTier: SubscriptionTier, currentLiveCount: number): number {
        const plan = SUBSCRIPTION_PLANS[userTier];
        const maxLive = plan.features.maxLivePortfolios;

        if (maxLive === -1) return -1; // unlimited

        return Math.max(0, maxLive - currentLiveCount);
    }

    /**
     * Get user-friendly status message
     * Calm, transparent, never threatening
     */
    getStatusMessage(userTier: SubscriptionTier, currentLiveCount: number): string {
        const plan = SUBSCRIPTION_PLANS[userTier];
        const maxLive = plan.features.maxLivePortfolios;

        if (maxLive === -1) {
            return `You have ${currentLiveCount} live ${currentLiveCount === 1 ? 'portfolio' : 'portfolios'}.`;
        }

        const remaining = this.getRemainingSlots(userTier, currentLiveCount);

        if (remaining === 0) {
            return `You're using your ${maxLive} live portfolio slot${maxLive > 1 ? 's' : ''}. Upgrade to publish more.`;
        }

        return `${currentLiveCount} of ${maxLive} portfolio${maxLive > 1 ? 's' : ''} live.`;
    }

    /**
     * Check if plan is available
     */
    isPlanAvailable(tier: SubscriptionTier): boolean {
        return SUBSCRIPTION_PLANS[tier].status === 'active';
    }

    /**
     * Get plan display name with status
     */
    getPlanDisplayName(tier: SubscriptionTier): string {
        const plan = SUBSCRIPTION_PLANS[tier];

        if (plan.status === 'coming_soon') {
            return `${plan.name} — Beta (Coming Soon)`;
        }

        if (plan.status === 'beta') {
            return `${plan.name} — Beta`;
        }

        return plan.name;
    }

    /**
     * Compare plans - show what user gains by upgrading
     * Honest comparison, no manipulation
     */
    getUpgradeBenefits(fromTier: SubscriptionTier, toTier: SubscriptionTier): string[] {
        const fromFeatures = SUBSCRIPTION_PLANS[fromTier].features;
        const toFeatures = SUBSCRIPTION_PLANS[toTier].features;
        const benefits: string[] = [];

        if (fromFeatures.maxLivePortfolios !== -1 && toFeatures.maxLivePortfolios === -1) {
            benefits.push('Unlimited live portfolios');
        }

        if (!fromFeatures.advancedTemplates && toFeatures.advancedTemplates) {
            benefits.push('Access to advanced templates');
        }

        if (!fromFeatures.customBranding && toFeatures.customBranding) {
            benefits.push('Custom branding options');
        }

        if (!fromFeatures.prioritySupport && toFeatures.prioritySupport) {
            benefits.push('Priority support');
        }

        if (!fromFeatures.analyticsAccess && toFeatures.analyticsAccess) {
            benefits.push('Portfolio analytics');
        }

        if (!fromFeatures.canCustomizeDomain && toFeatures.canCustomizeDomain) {
            benefits.push('Custom domain support');
        }

        return benefits;
    }
}

// Singleton instance
export const subscriptionService = new SubscriptionService();

// Helper hooks for React components
export function useSubscriptionAccess(userSubscription: UserSubscription) {
    const canPublish = subscriptionService.canPublishPortfolio(
        userSubscription.tier,
        userSubscription.currentLivePortfolios
    );

    const canShare = subscriptionService.canSharePortfolio(
        userSubscription.tier,
        userSubscription.currentLivePortfolios
    );

    const canUseAdvanced = subscriptionService.canUseAdvancedTemplates(
        userSubscription.tier
    );

    const remaining = subscriptionService.getRemainingSlots(
        userSubscription.tier,
        userSubscription.currentLivePortfolios
    );

    const statusMessage = subscriptionService.getStatusMessage(
        userSubscription.tier,
        userSubscription.currentLivePortfolios
    );

    return {
        canPublish,
        canShare,
        canUseAdvanced,
        remaining,
        statusMessage,
        tier: userSubscription.tier,
        features: subscriptionService.getPlanFeatures(userSubscription.tier)
    };
}
