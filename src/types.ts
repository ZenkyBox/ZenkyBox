/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScreenType = 'home' | 'lab' | 'product' | 'bulk' | 'cart';

export interface CartItem {
  id: string;
  type: 'standard' | 'custom';
  title: string;
  price: number;
  quantity: number;
  image: string;
  boxDesign?: string;
  message?: string;
  photoUrl?: string;
}

export interface GiftBox {
  id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  tag: string;
  items: string[];
}

export interface PersonalizationData {
  designId: string;
  message: string;
  photos: string[];
  recipientName: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'zenky';
  text: string;
  timestamp: Date;
}

export interface BulkQuoteRequest {
  fullName: string;
  companyName: string;
  eventType: string;
  quantity: number;
  deliveryDate: string;
  specialRequirements: string;
}
