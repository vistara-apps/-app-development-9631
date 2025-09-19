export interface User {
  userId: string;
  email: string;
  notificationPreferences: NotificationPreferences;
  savedGrants: string[];
  subscriptionTier: 'free' | 'premium';
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  frequency: 'immediate' | 'daily' | 'weekly';
}

export interface Criteria {
  criteriaId: string;
  userId: string;
  industry: string[];
  demographics: string[];
  location: string[];
  minGrantSize: number;
  maxGrantSize?: number;
}

export interface Grant {
  grantId: string;
  title: string;
  description: string;
  eligibility: string[];
  deadline: string;
  url: string;
  source: string;
  amount: string;
  industry: string[];
  location: string[];
  targetDemographics: string[];
  isNew?: boolean;
}

export interface Reminder {
  reminderId: string;
  userId: string;
  grantId: string;
  reminderDate: string;
  isActive: boolean;
}

export interface EligibilityCheck {
  question: string;
  type: 'boolean' | 'select' | 'number';
  options?: string[];
  required: boolean;
}