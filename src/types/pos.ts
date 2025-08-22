export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  status: 'available' | 'out_of_stock';
  description?: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  note?: string;
  subtotal: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  discountType: 'percentage' | 'fixed';
  tax: number;
  grandTotal: number;
  paymentType: 'cash' | 'digital' | 'card';
  createdAt: Date;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'cashier';
  status: 'active' | 'inactive';
}

export interface SalesStats {
  totalRevenue: number;
  totalOrders: number;
  topProducts: { product: Product; quantity: number }[];
  todaySales: number;
}

export type Category = 'All' | 'Fast Food' | 'Drinks' | 'Desserts' | 'Snacks';