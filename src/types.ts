/**
 * ThreadAI Typings
 */

export type ClothingCategory = 'tops' | 'bottoms' | 'outerwear' | 'shoes' | 'accessories';

export interface ClothingItem {
  id: string;
  name: string;
  category: ClothingCategory;
  price: number;
  timesWorn: number;
  imageUrl: string;
  color: string;
  brand?: string;
  size?: string;
  hasBgRemoved: boolean;
  createdAt: string;
}

export interface OutfitRecommendation {
  id: string;
  name: string;
  itemIds: string[];
  occasion: string;
  weatherTemp: string;
  weatherCondition: string;
  explanation: string;
  createdAt: string;
  isLogged: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  isPremium: boolean;
  avatarUrl: string;
  joinedAt: string;
  monthlyLimitGenerations: number;
  usedGenerationsThisWeek: number;
}

export interface WearLog {
  id: string;
  date: string;
  itemIds: string[];
  notes?: string;
}
