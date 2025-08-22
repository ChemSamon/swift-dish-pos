import { Product, Order, User } from '../types/pos';

import burgerImg from '@/assets/burger.jpg';
import wingsImg from '@/assets/wings.jpg';
import saladImg from '@/assets/salad.jpg';
import colaImg from '@/assets/cola.jpg';
import orangeJuiceImg from '@/assets/orange-juice.jpg';
import icedCoffeeImg from '@/assets/iced-coffee.jpg';
import chocolateCakeImg from '@/assets/chocolate-cake.jpg';
import iceCreamImg from '@/assets/ice-cream.jpg';
import applePieImg from '@/assets/apple-pie.jpg';
import friesImg from '@/assets/fries.jpg';
import nachosImg from '@/assets/nachos.jpg';
import onionRingsImg from '@/assets/onion-rings.jpg';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Classic Burger',
    price: 12.99,
    category: 'Fast Food',
    image: burgerImg,
    status: 'available',
    description: 'Juicy beef patty with lettuce, tomato, and special sauce'
  },
  {
    id: '2',
    name: 'Chicken Wings',
    price: 9.99,
    category: 'Fast Food',
    image: wingsImg,
    status: 'available',
    description: 'Crispy chicken wings with buffalo sauce'
  },
  {
    id: '3',
    name: 'Caesar Salad',
    price: 8.99,
    category: 'Fast Food',
    image: saladImg,
    status: 'available',
    description: 'Fresh romaine lettuce with caesar dressing'
  },
  {
    id: '4',
    name: 'Coca Cola',
    price: 2.99,
    category: 'Drinks',
    image: colaImg,
    status: 'available',
    description: 'Refreshing cola drink'
  },
  {
    id: '5',
    name: 'Fresh Orange Juice',
    price: 4.99,
    category: 'Drinks',
    image: orangeJuiceImg,
    status: 'available',
    description: 'Freshly squeezed orange juice'
  },
  {
    id: '6',
    name: 'Iced Coffee',
    price: 3.99,
    category: 'Drinks',
    image: icedCoffeeImg,
    status: 'available',
    description: 'Cold brew coffee with ice'
  },
  {
    id: '7',
    name: 'Chocolate Cake',
    price: 6.99,
    category: 'Desserts',
    image: chocolateCakeImg,
    status: 'available',
    description: 'Rich chocolate cake with frosting'
  },
  {
    id: '8',
    name: 'Ice Cream Sundae',
    price: 5.99,
    category: 'Desserts',
    image: iceCreamImg,
    status: 'available',
    description: 'Vanilla ice cream with chocolate sauce'
  },
  {
    id: '9',
    name: 'Apple Pie',
    price: 4.99,
    category: 'Desserts',
    image: applePieImg,
    status: 'out_of_stock',
    description: 'Traditional apple pie with cinnamon'
  },
  {
    id: '10',
    name: 'French Fries',
    price: 3.99,
    category: 'Snacks',
    image: friesImg,
    status: 'available',
    description: 'Crispy golden french fries'
  },
  {
    id: '11',
    name: 'Nachos',
    price: 7.99,
    category: 'Snacks',
    image: nachosImg,
    status: 'available',
    description: 'Tortilla chips with cheese and jalapeños'
  },
  {
    id: '12',
    name: 'Onion Rings',
    price: 5.99,
    category: 'Snacks',
    image: onionRingsImg,
    status: 'available',
    description: 'Crispy battered onion rings'
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Admin',
    email: 'admin@foodpos.com',
    role: 'admin',
    status: 'active'
  },
  {
    id: '2',
    name: 'Jane Cashier',
    email: 'cashier@foodpos.com',
    role: 'cashier',
    status: 'active'
  },
  {
    id: '3',
    name: 'Mike Staff',
    email: 'mike@foodpos.com',
    role: 'cashier',
    status: 'inactive'
  }
];

export const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-001',
    customerName: 'John Doe',
    items: [
      {
        id: '1',
        product: mockProducts[0],
        quantity: 2,
        note: 'No onions',
        subtotal: 25.98
      },
      {
        id: '2',
        product: mockProducts[3],
        quantity: 1,
        subtotal: 2.99
      }
    ],
    subtotal: 28.97,
    discount: 2.90,
    discountType: 'percentage',
    tax: 2.61,
    grandTotal: 28.68,
    paymentType: 'cash',
    createdAt: new Date('2024-01-15T10:30:00'),
    status: 'completed'
  },
  {
    id: '2',
    orderNumber: 'ORD-002',
    customerName: 'Jane Smith',
    items: [
      {
        id: '3',
        product: mockProducts[6],
        quantity: 1,
        note: 'Extra chocolate',
        subtotal: 6.99
      }
    ],
    subtotal: 6.99,
    discount: 0,
    discountType: 'fixed',
    tax: 0.63,
    grandTotal: 7.62,
    paymentType: 'card',
    createdAt: new Date('2024-01-15T11:15:00'),
    status: 'completed'
  }
];