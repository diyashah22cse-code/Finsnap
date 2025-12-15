export interface BillItem {
  name: string;
  quantity: number;
  price: number;
}

export interface BillData {
  id: string;
  vendor: string;
  date: string; // ISO Date YYYY-MM-DD
  totalAmount: number;
  currency: string;
  category: string;
  items: BillItem[];
  summary: string;
  createdAt: number;
  imageUrl?: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  HISTORY = 'HISTORY',
  ANALYTICS = 'ANALYTICS'
}

export const CATEGORIES = [
  'Food & Dining',
  'Groceries',
  'Transportation',
  'Utilities',
  'Shopping',
  'Health',
  'Entertainment',
  'Business',
  'Other'
];