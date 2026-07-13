export type Page = 'home' | 'menu' | 'concept' | 'access' | 'reservation';

export type MenuCategory = 'raw' | 'cooked' | 'dish' | 'drink';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: MenuCategory;
  isSeasonal?: boolean;
  isRecommended?: boolean;
  origins?: string; // Origin port/area of oysters, e.g. "厚岸産", "広島産", "三陸産"
}

export interface Reservation {
  id: string;
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
  email: string;
  course: string;
  specialRequests?: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  category: 'info' | 'menu' | 'event';
  content: string;
}
