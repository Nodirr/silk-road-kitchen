import { TABLES, MOCK_BOOKINGS } from '../data/tables';
import { Table, Booking } from '../types/table';

class BookingService {
  findFreeTable(date: string, time: string, guests: number): Table | null {
    // 1. Filter tables by capacity (seats >= guests)
    const suitableTables = TABLES.filter((table) => table.seats >= guests);

    // 2. Sort by capacity (ascending) to pick the smallest fit
    suitableTables.sort((a, b) => a.seats - b.seats);

    // 3. Check against mock bookings for conflicts
    for (const table of suitableTables) {
      const isOccupied = MOCK_BOOKINGS.some(
        (booking) =>
          booking.tableId === table.id &&
          booking.date === date &&
          booking.time === time
      );

      if (!isOccupied) {
        return table;
      }
    }

    return null;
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
}

export const bookingService = new BookingService();
