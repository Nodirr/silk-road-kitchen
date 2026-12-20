import { OrderItem } from '../types/order';
import { MenuItem } from '../types/menu';

class PreOrderStore {
  private items: Map<string, OrderItem> = new Map();
  private bookingDate: string | null = null;
  private bookingTime: string | null = null;
  private guests: number = 2;
  private listeners: Set<() => void> = new Set();

  setBooking(date: string, time: string, guests: number = 2) {
    this.bookingDate = date;
    this.bookingTime = time;
    this.guests = guests;
    this.notify();
  }

  getBooking() {
    return { date: this.bookingDate, time: this.bookingTime, guests: this.guests };
  }

  getGuestCount() {
    return this.guests;
  }

  addItem(menuItem: MenuItem, quantity: number = 1) {
    const existing = this.items.get(menuItem.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.set(menuItem.id, { menuItem, quantity });
    }
    this.notify();
  }

  updateQuantity(menuItemId: string, quantity: number) {
    const item = this.items.get(menuItemId);
    if (item) {
      if (quantity <= 0) {
        this.items.delete(menuItemId);
      } else {
        item.quantity = quantity;
      }
      this.notify();
    }
  }

  removeItem(menuItemId: string) {
    this.items.delete(menuItemId);
    this.notify();
  }

  clear() {
    this.items.clear();
    this.bookingDate = null;
    this.bookingTime = null;
    this.notify();
  }

  getItems(): OrderItem[] {
    return Array.from(this.items.values());
  }

  getTotal(): number {
    return this.getItems().reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  }

  getItemCount(): number {
    return this.getItems().reduce((sum, item) => sum + item.quantity, 0);
  }

  getMaxPrepTime(): number {
    return Math.max(0, ...this.getItems().map(item => item.menuItem.prepTime));
  }

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l());
  }
}

export const preOrderStore = new PreOrderStore();
