import { TABLES, MOCK_BOOKINGS } from '../data/tables';
import { Table } from '../types/table';
import { Booking, CreateBookingInput } from '../types/booking';

class BookingService {
  private activeBookings: Booking[] = [];

  constructor() {
    // In a real app, we'd initialize from a database. 
    // Here we'll manage them in the service/context.
  }

  findFreeTable(date: string, time: string, guests: number): Table | null {
    // 1. Filter tables by capacity (seats >= guests)
    const suitableTables = TABLES.filter((table) => table.seats >= guests);

    // 2. Sort by capacity (ascending) to pick the smallest fit
    suitableTables.sort((a, b) => a.seats - b.seats);

    // 3. Check against mock bookings AND active bookings for conflicts
    for (const table of suitableTables) {
      const isOccupiedByMock = MOCK_BOOKINGS.some(
        (booking) =>
          booking.tableId === table.id &&
          booking.date === date &&
          booking.time === time
      );

      const isOccupiedByActive = this.activeBookings.some(
        (booking) =>
          booking.table.id === table.id &&
          booking.date === date &&
          booking.time === time &&
          booking.status !== 'cancelled'
      );

      if (!isOccupiedByMock && !isOccupiedByActive) {
        return table;
      }
    }

    return null;
  }

  createBooking(input: CreateBookingInput): Booking {
    const table = this.findFreeTable(input.date, input.time, input.guests);
    
    if (!table) {
      throw new Error('No table available for this time and guest count.');
    }

    const booking: Booking = {
      id: this.generateBookingId(),
      customer: input.customer,
      table: table,
      date: input.date,
      time: input.time,
      guests: input.guests,
      status: 'confirmed',
      preOrder: input.preOrder,
    };

    this.activeBookings.push(booking);
    return booking;
  }

  private generateBookingId(): string {
    const random = Math.floor(1000 + Math.random() * 9000);
    return `SRK-${random}`;
  }

  getAlternativeSlots(date: string, time: string, guests: number): string[] {
    const alternatives: string[] = [];
    const [hours] = time.split(':').map(Number);
    
    // Check subsequent time slots (every 1 hour)
    let currentHour = hours;

    for (let i = 0; i < 5 && alternatives.length < 2; i++) {
      currentHour += 1;
      
      if (currentHour >= 23) break;

      const nextTime = `${currentHour.toString().padStart(2, '0')}:00`;
      if (this.findFreeTable(date, nextTime, guests)) {
        alternatives.push(nextTime);
      }
    }

    return alternatives;
  }

  // Helper to add externally (from Context)
  registerBooking(booking: Booking) {
    this.activeBookings.push(booking);
  }

  cancelBooking(id: string): boolean {
    const bookingIndex = this.activeBookings.findIndex((b) => b.id === id);
    if (bookingIndex === -1) return false;

    const booking = this.activeBookings[bookingIndex];
    
    if (!this.canCancel(booking)) {
      throw new Error('Cancellations are only allowed up to 2 hours before the booking.');
    }

    this.activeBookings[bookingIndex].status = 'cancelled';
    return true;
  }

  canCancel(booking: Booking): boolean {
    const now = new Date();
    const [year, month, day] = booking.date.split('-').map(Number);
    const [hours, minutes] = booking.time.split(':').map(Number);
    
    const bookingDate = new Date(year, month - 1, day, hours, minutes);
    const diffMs = bookingDate.getTime() - now.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);

    return diffHours >= 2;
  }
}

export const bookingService = new BookingService();
