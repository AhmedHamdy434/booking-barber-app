import { parse, format, addMinutes, isBefore, isAfter, isEqual } from 'date-fns';
import { Booking } from '../types';

export const bookingUtils = {
  /**
   * Generates possible start times for a service within working hours.
   * Instead of a fixed 30min interval, it can be customized.
   * We'll use 15 or 30 min as the "step" for flexibility.
   */
  generateSlots(startTimeStr: string, endTimeStr: string, interval: number = 30): string[] {
    const slots: string[] = [];
    let current = parse(startTimeStr, 'HH:mm:ss', new Date());
    const end = parse(endTimeStr, 'HH:mm:ss', new Date());

    while (isBefore(current, end)) {
      slots.push(format(current, 'HH:mm'));
      current = addMinutes(current, interval);
    }

    return slots;
  },

  /**
   * Checks if a potential booking overlaps with existing ones.
   * @param slotStart The start time of the slot being checked (HH:mm)
   * @param duration The duration of the service being booked (minutes)
   * @param existingBookings List of existing bookings for that day
   */
  isSlotAvailable(
    slotStart: string,
    duration: number,
    existingBookings: Booking[]
  ): boolean {
    const newStart = parse(slotStart, 'HH:mm', new Date());
    const newEnd = addMinutes(newStart, duration);

    for (const booking of existingBookings) {
      if (booking.status === 'cancelled') continue;

      const bStart = parse(booking.time.slice(0, 5), 'HH:mm', new Date());
      const bDuration = booking.services?.duration || 30;
      const bEnd = addMinutes(bStart, bDuration);

      // Overlap check: (StartA < EndB) && (EndA > StartB)
      if (isBefore(newStart, bEnd) && isAfter(newEnd, bStart)) {
        return false;
      }
    }

    return true;
  },

  /**
   * Returns a list of occupied time ranges for display.
   */
  getOccupiedRanges(existingBookings: Booking[]) {
    return existingBookings
      .filter(b => b.status !== 'cancelled')
      .map(b => {
        const start = b.time.slice(0, 5);
        const duration = b.services?.duration || 30;
        const startTime = parse(start, 'HH:mm', new Date());
        const endTime = addMinutes(startTime, duration);
        return {
          start,
          end: format(endTime, 'HH:mm'),
          service: b.services?.name
        };
      })
      .sort((a, b) => a.start.localeCompare(b.start));
  }
};
