import { MenuItem } from './menu';

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface PreOrder {
  items: OrderItem[];
  bookingDate: string;
  bookingTime: string;
}
