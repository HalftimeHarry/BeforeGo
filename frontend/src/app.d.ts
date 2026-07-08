declare global {
  namespace App {
    // interface Error {}
    interface Locals {
      pb: import('pocketbase').default;
      user: {
        id: string;
        email: string;
        name: string;
        promptGenerationCount: number;
        freePromptLimit: number;
        subscriptionStatus: string;
        appRole: string;
        partnershipStatus: string;
        effectiveRole: string;
      } | null;
    }
    interface PageData {
      user?: App.Locals['user'];
      quota?: {
        used: number;
        limit: number;
        remaining: number;
        requiresUpgrade: boolean;
        isSubscribed: boolean;
      } | null;
      guestQuota?: {
        used: number;
        limit: number;
        remaining: number;
        requiresAccount: boolean;
      } | null;
      recommendations?: Array<{
        id: string;
        name: string;
        partnerName: string;
        targetCategory: string;
        description: string;
        priceNote: string;
        affiliateUrl: string;
        commissionModel: string;
        isActive: boolean;
        priority: number;
      }>;
    }
    // interface PageState {}
    // interface Platform {}
  }
}

export {};