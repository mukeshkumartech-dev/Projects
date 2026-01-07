/**
 * useSubscription Hook
 * Easy access to subscription state and access control
 */

import { useState, useEffect } from 'react';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { UserSubscription, SubscriptionTier } from '@/types/subscription';
import { subscriptionService, useSubscriptionAccess } from '@/lib/subscription-service';

// Mock subscription for development - replace with actual Firestore query
const getMockSubscription = (userId: string): UserSubscription => ({
    userId,
    tier: 'free',
    status: 'active',
    startDate: new Date().toISOString(),
    autoRenew: true,
    currentLivePortfolios: 0,
    totalPortfolios: 0
});

export function useSubscription() {
    const [subscription, setSubscription] = useState<UserSubscription | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (user) => {
            if (user) {
                try {
                    // TODO: Replace with actual Firestore query
                    // const docRef = doc(db, 'subscriptions', user.uid);
                    // const docSnap = await getDoc(docRef);

                    // For now, use mock data
                    const mockSub = getMockSubscription(user.uid);
                    setSubscription(mockSub);
                } catch (error) {
                    console.error('Error loading subscription:', error);
                    // Fallback to free tier
                    setSubscription(getMockSubscription(user.uid));
                }
            } else {
                setSubscription(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const access = subscription ? useSubscriptionAccess(subscription) : null;

    const updateLivePortfolioCount = (count: number) => {
        if (subscription) {
            setSubscription({
                ...subscription,
                currentLivePortfolios: count
            });
        }
    };

    return {
        subscription,
        loading,
        access,
        updateLivePortfolioCount,
        isLoading: loading
    };
}
