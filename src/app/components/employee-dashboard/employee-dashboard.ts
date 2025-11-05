import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { LucideAngularModule } from 'lucide-angular';

import { AuthService } from '../../services/auth';
import { BookingService } from '../../services/booking';
import { BookingStatus, Booking } from '../../models/booking.model';
import { BookingListComponent } from '../booking-list/booking-list'; 

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, BookingListComponent],
  templateUrl: './employee-dashboard.html',
})
export class EmployeeDashboardComponent {
  public authService = inject(AuthService);
  public bookingService = inject(BookingService);

  public filter = signal<'all' | BookingStatus>('all');

  public filteredBookings = computed(() => {
    const filter = this.filter();
    const bookings: Booking[] = this.bookingService.allBookings(); 

    if (filter === 'all') {
      return bookings.sort((a: Booking, b: Booking) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime());
    }
    return bookings
      .filter((b: Booking) => b.status === filter)
      .sort((a: Booking, b: Booking) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime());
  });

  public stats = computed(() => {
    const bookings: Booking[] = this.bookingService.allBookings();
    return {
      total: bookings.length,
      pendente: bookings.filter((b: Booking) => b.status === 'pendente').length,
      confirmado: bookings.filter((b: Booking) => b.status === 'confirmado').length,
      concluido: bookings.filter((b: Booking) => b.status === 'concluido').length,
      cancelado: bookings.filter((b: Booking) => b.status === 'cancelado').length,
      totalReceitaAdiantamento: bookings
        .filter((b: Booking) => b.pagamento.status === 'pago')
        .reduce((sum: number, b: Booking) => sum + b.pagamento.valorAdiantamento, 0),
      totalReceitaCompleta: bookings
        .filter((b: Booking) => b.pagamento.status === 'pago')
        .reduce((sum: number, b: Booking) => sum + b.pagamento.valorTotal, 0),
    };
  });
}