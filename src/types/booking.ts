import { Table } from './table';
import { PreOrder } from './order';

export interface Customer {
  name: string;
  phone: string;
}

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export interface Booking {
  id: string; // e.g., "SRK-104"
  customer: Customer;
  table: Table;
  date: string;
  time: string;
  guests: number;
  status: BookingStatus;
  preOrder?: PreOrder;
}

export interface CreateBookingInput {
  customer: Customer;
  date: string;
  time: string;
  guests: number;
  preOrder?: PreOrder;
}
