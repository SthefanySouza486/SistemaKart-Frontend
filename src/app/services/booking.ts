import { Injectable, signal, computed, inject } from '@angular/core';
import { Booking, BookingStatus, PaymentInfo } from '../models/booking.model';
import { AuthService } from './auth'; 

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private authService = inject(AuthService);

  private bookingsSignal = signal<Booking[]>([]);

  public allBookings = this.bookingsSignal.asReadonly();

  public currentUserBookings = computed(() => {
    const user = this.authService.user();
    if (!user) {
      return [];
    }
    return this.allBookings()
      .filter(b => b.userId === user.id)
      .sort((a, b) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime());
  });

  constructor() {
    const bookings = localStorage.getItem('bookings');
    if (bookings) {
      this.bookingsSignal.set(JSON.parse(bookings));
    }
  }

  createBooking(booking: Omit<Booking, 'id' | 'criadoEm'>): Booking {
    const newBooking: Booking = {
      ...booking,
      id: Date.now().toString(),
      criadoEm: new Date().toISOString(),
    };

    this.bookingsSignal.update(currentBookings => {
      const updatedBookings = [...currentBookings, newBooking];
      localStorage.setItem('bookings', JSON.stringify(updatedBookings));
      return updatedBookings;
    });

    return newBooking;
  }

  updateBookingStatus(bookingId: string, status: BookingStatus): void {
    this.bookingsSignal.update(bookings => {
      const updatedBookings = bookings.map(b => 
        b.id === bookingId ? { ...b, status: status } : b
      );
      localStorage.setItem('bookings', JSON.stringify(updatedBookings));
      return updatedBookings;
    });
  }

  deleteBooking(bookingId: string): void {
    this.bookingsSignal.update(bookings => {
      const filtered = bookings.filter(b => b.id !== bookingId);
      localStorage.setItem('bookings', JSON.stringify(filtered));
      return filtered;
    });
  }

  updatePaymentInfo(bookingId: string, paymentInfo: PaymentInfo): void {
    this.bookingsSignal.update(bookings => {
      const updatedBookings = bookings.map(b => 
        b.id === bookingId ? { ...b, pagamento: paymentInfo } : b
      );
      localStorage.setItem('bookings', JSON.stringify(updatedBookings));
      return updatedBookings;
    });
  }

  getAvailableTimesForDay(dayOfWeek: number): string[] {
    switch (dayOfWeek) {
      case 0: return ['09:00', '10:00', '11:00'];
      case 6: return ['15:00', '16:00', '17:00'];
      default: return ['19:30'];
    }
  }

  isTimeSlotAvailable(date: string, time: string): boolean {
    const existingBooking = this.bookingsSignal().find(
      b => b.data === date && b.horario === time && b.status !== 'cancelado'
    );
    return !existingBooking;
  }

  calculateBookingPrice(quantidadePessoas: number): number {
    const precoPorPessoa = 90;
    return quantidadePessoas * precoPorPessoa;
  }

  calculateDepositPrice(): number {
    return 90;
  }
}