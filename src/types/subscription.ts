/**
 * Subscription Type Definitions
 * Professional, trust-building subscription system
 * No dark patterns, no pressure tactics
 */

export type SubscriptionTier = 'free' | 'premium' | 'diamond';

export type SubscriptionStatus = 'active' | 'cancelled' | 'expired' | 'trial';

export type PlanStatus = 'active' | 'beta' | 'coming_soon';

export interface SubscriptionFeatures {
    // Portfolio limits
    maxLivePortfolios: number;  // -1 = unlimited
    maxTotalPortfolios: number; // -1 = unlimited

    // Sharing & Publishing
    canShareLinks: boolean;
    canPublishMultiple: boolean;
    canCustomizeDomain: boolean;

    // Templates & Design
    advancedTemplates: boolean;
    customBranding: boolean;

    // Support & Features
    prioritySupport: boolean;
    analyticsAccess: boolean;
    exportOptions: boolean;
}

export interface SubscriptionPlan {
    tier: SubscriptionTier;
    name: string;
    tagline: string;
    price: number;
    interval: 'month' | 'year';
    features: SubscriptionFeatures;
    status: PlanStatus;
    popular?: boolean;

    // User-facing descriptions
    description: string;
    featureList: string[];
    upgradeMessage?: string;
}

export interface UserSubscription {
    userId: string;
    tier: SubscriptionTier;
    status: SubscriptionStatus;
    startDate: string;
    endDate?: string;
    autoRenew: boolean;

    // Usage tracking
    currentLivePortfolios: number;
    totalPortfolios: number;
}

export interface UpgradeContext {
    action: 'publish' | 'share' | 'customize' | 'analytics';
    currentTier: SubscriptionTier;
    requiredTier: SubscriptionTier;
    reason: string;
    calmMessage: string;  // Never aggressive
}

// Subscription Plans Configuration
export const SUBSCRIPTION_PLANS: Record<SubscriptionTier, SubscriptionPlan> = {
    free: {
        tier: 'free',
        name: 'Free',
        tagline: 'Get started with your portfolio',
        price: 0,
        interval: 'month',
        status: 'active',
        description: 'Perfect for trying out the platform and creating your first portfolio.',
        featureList: [
            'Create unlimited portfolios',
            'Preview all templates',
            'Edit and customize content',
            'One live portfolio',
            'Basic sharing'
        ],
        features: {
            maxLivePortfolios: 1,
            maxTotalPortfolios: -1,  // unlimited
            canShareLinks: true,
            canPublishMultiple: false,
            canCustomizeDomain: false,
            advancedTemplates: false,
            customBranding: false,
            prioritySupport: false,
            analyticsAccess: false,
            exportOptions: true
        }
    },

    premium: {
        tier: 'premium',
        name: 'Premium',
        tagline: 'For professionals ready to showcase their work',
        price: 9.99,
        interval: 'month',
        status: 'active',
        popular: true,
        description: 'Everything you need to manage multiple portfolios professionally.',
        featureList: [
            'Unlimited live portfolios',
            'Share unlimited links',
            'Advanced templates',
            'Custom branding',
            'Priority support',
            'Portfolio analytics',
            'Export options'
        ],
        upgradeMessage: 'Upgrade to Premium to publish and manage multiple portfolios.',
        features: {
            maxLivePortfolios: -1,  // unlimited
            maxTotalPortfolios: -1,
            canShareLinks: true,
            canPublishMultiple: true,
            canCustomizeDomain: false,
            advancedTemplates: true,
            customBranding: true,
            prioritySupport: true,
            analyticsAccess: true,
            exportOptions: true
        }
    },

    diamond: {
        tier: 'diamond',
        name: 'Diamond',
        tagline: 'Advanced features for power users',
        price: 29.99,
        interval: 'month',
        status: 'coming_soon',
        description: 'Premium features plus early access to new capabilities. Coming soon.',
        featureList: [
            'Everything in Premium',
            'Custom domain support',
            'Advanced analytics',
            'API access',
            'White-label options',
            'Dedicated support',
            'Early access to features'
        ],
        features: {
            maxLivePortfolios: -1,
            maxTotalPortfolios: -1,
            canShareLinks: true,
            canPublishMultiple: true,
            canCustomizeDomain: true,
            advancedTemplates: true,
            customBranding: true,
            prioritySupport: true,
            analyticsAccess: true,
            exportOptions: true
        }
    }
};
