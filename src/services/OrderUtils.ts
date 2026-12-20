/**
 * Calculates the time cooking should start.
 * @param bookingTime HH:mm format
 * @param maxPrepTime minutes
 * @returns HH:mm format
 */
export function calculateKitchenStartTime(bookingTime: string, maxPrepTime: number): string {
  const [hours, minutes] = bookingTime.split(':').map(Number);
  const totalMinutes = hours * 60 + minutes;
  const startMinutes = totalMinutes - maxPrepTime;
  
  if (startMinutes < 0) return "00:00";
  
  const startHours = Math.floor(startMinutes / 60);
  const remainingMinutes = startMinutes % 60;
  
  return `${String(startHours).padStart(2, '0')}:${String(remainingMinutes).padStart(2, '0')}`;
}

/**
 * Checks if a booking is within 2 hours of now.
 */
export function isWithinTwoHours(date: string, time: string): boolean {
  const [hours, minutes] = time.split(':').map(Number);
  const bookingDate = new Date(date);
  bookingDate.setHours(hours, minutes, 0, 0);
  
  const now = new Date();
  const diffMs = bookingDate.getTime() - now.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);
  
  return diffHours >= 0 && diffHours < 2;
}
