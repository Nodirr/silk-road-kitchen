import { Table, Booking } from '../types/table';

export const TABLES: Table[] = [
  { id: '1', name: 'Table 1', seats: 2 },
  { id: '2', name: 'Table 2', seats: 2 },
  { id: '3', name: 'Table 3', seats: 4 },
  { id: '4', name: 'Table 4', seats: 4 },
  { id: '5', name: 'Table 5', seats: 6 },
  { id: '6', name: 'Table 6', seats: 10 },
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    tableId: '1',
    date: '2026-12-20',
    time: '19:00',
    guestCount: 2,
  },
  {
    id: 'b2',
    tableId: '3',
    date: '2026-12-20',
    time: '19:00',
    guestCount: 4,
  },
  {
    id: 'b3',
    tableId: '6',
    date: '2026-12-21',
    time: '20:00',
    guestCount: 8,
  },
];
