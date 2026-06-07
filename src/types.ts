/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// product.types.ts
export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  category: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  pageUrl: string;
  colors: string[];
  sizes: string[];
  inStock: boolean;
  tags: string[];
  createdAt?: string;
}

// chat.types.ts
export interface Message {
  _id: string;
  role: 'user' | 'assistant';
  content: string;
  products?: Product[];
  createdAt: string;
}

export interface ChatSession {
  _id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
}

// user.types.ts
export interface User {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: 'free' | 'pro';
  createdAt: string;
}
