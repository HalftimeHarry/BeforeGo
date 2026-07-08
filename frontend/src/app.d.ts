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
    }
    // interface PageState {}
    // interface Platform {}
  }
}

export {};