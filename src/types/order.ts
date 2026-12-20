import { MenuItem } from './menu';

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface PreOrder {
  items: OrderItem[];
  total: () => number;
  kitchenStartTime: (bookingTime: string) => string;
}
