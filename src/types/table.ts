export interface Table {
  id: string;
  name: string;
  seats: number;
}

export interface Booking {
  id: string;
  tableId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  guestCount: number;
}
