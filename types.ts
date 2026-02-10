
export enum ViewType {
  HOME = 'HOME',
  DETAIL = 'DETAIL',
  APPLICATION = 'APPLICATION',
  PERSONAL_INFO = 'PERSONAL_INFO',
  REVIEW = 'REVIEW',
  SUCCESS = 'SUCCESS',
  MESSAGES = 'MESSAGES',
  PROFILE = 'PROFILE',
  CHAT = 'CHAT',
  FAVORITES = 'FAVORITES'
}

export enum PetCategory {
  ALL = 'ALL',
  DOG = 'DOG',
  CAT = 'CAT'
}

export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: 'male' | 'female';
  weight: string;
  image: string;
  distance: string;
  status?: 'new' | 'urgent' | 'adopted';
  tags: string[];
  description: string;
  location: string;
  category: PetCategory;
}

export interface AdoptionFormData {
  housing: string;
  experience: string;
  time: number;
  reason: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
}

export interface Message {
  id: string;
  senderName: string;
  avatar: string;
  lastMessage: string;
  time: string;
  status?: 'consulting' | 'success' | 'adopted';
  unread?: boolean;
  active?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
