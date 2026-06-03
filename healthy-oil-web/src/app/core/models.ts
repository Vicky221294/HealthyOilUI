export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'CUSTOMER' | 'ADMIN';
}

export interface AuthResponse {
  user: User;
  accessToken: string;
}

export interface OilHealthInfo {
  benefitTitle: string;
  benefitDescription: string;
  nutritionNotes?: string;
  usageNotes?: string;
}

export interface Oil {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl?: string;
  price: number;
  currency: string;
  stockQuantity: number;
  healthInfos: OilHealthInfo[];
}

export interface CartItem {
  id: string;
  oilId: string;
  oilName: string;
  oilSlug: string;
  imageUrl?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Cart {
  id: string;
  status: 'ACTIVE' | 'CHECKED_OUT';
  items: CartItem[];
  subtotal: number;
}

export interface OrderItem {
  id: string;
  oilName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: string;
  subtotal: number;
  tax: number;
  shippingFee: number;
  total: number;
  shippingName: string;
  shippingPhone: string;
  shippingAddressLine1: string;
  shippingAddressLine2?: string;
  shippingCity: string;
  shippingState: string;
  shippingPostalCode: string;
  shippingCountry: string;
  createdAt: string;
  items: OrderItem[];
}

