import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Booking, CreateBookingInput } from '../types/booking';
import { bookingService } from '../services/BookingService';

interface BookingContextType {
  bookings: Booking[];
  addBooking: (input: CreateBookingInput) => Booking;
  getBookingById: (id: string) => Booking | undefined;
  cancelBooking: (id: string) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const addBooking = (input: CreateBookingInput) => {
    const newBooking = bookingService.createBooking(input);
    setBookings((prev) => [...prev, newBooking]);
    return newBooking;
  };

  const getBookingById = (id: string) => {
    return bookings.find((b) => b.id === id);
  };

  const cancelBooking = (id: string) => {
    try {
      const success = bookingService.cancelBooking(id);
      if (success) {
        setBookings((prev) => 
          prev.map((b) => b.id === id ? { ...b, status: 'cancelled' } : b)
        );
      }
    } catch (error: any) {
      throw error;
    }
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, getBookingById, cancelBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return context;
}
