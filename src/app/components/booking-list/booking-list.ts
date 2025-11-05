import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { LucideAngularModule } from 'lucide-angular';
import { toast } from 'ngx-sonner';

import { BookingService } from '../../services/booking';
import { Booking, BookingStatus, PaymentStatus } from '../../models/booking.model';

const statusConfig: Record<BookingStatus, { label: string; class: string }> = {
  pendente: { label: 'Pendente', class: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  confirmado: { label: 'Confirmado', class: 'bg-green-100 text-green-800 border-green-200' },
  cancelado: { label: 'Cancelado', class: 'bg-red-100 text-red-800 border-red-200' },
  concluido: { label: 'Concluído', class: 'bg-blue-100 text-blue-800 border-blue-200' },
};

const paymentStatusConfig: Record<PaymentStatus, { label: string; class: string }> = {
  pendente: { label: 'Pagamento Pendente', class: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  pago: { label: 'Pago', class: 'bg-green-100 text-green-800 border-green-200' },
  falhou: { label: 'Falhou', class: 'bg-red-100 text-red-800 border-red-200' },
};

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './booking-list.html',
})
export class BookingListComponent {
  @Input() bookings: Booking[] = [];
  @Input() isEmployee = false;

  public bookingService = inject(BookingService);

  public dialogOpenForBookingId: string | null = null;

  public statusConfig = statusConfig;
  public paymentStatusConfig = paymentStatusConfig;
  public raceTypeLabels: Record<string, string> = {
    individual: 'Individual',
    grupo: 'Grupo',
    campeonato: 'Campeonato',
  };

  public handleStatusChange(bookingId: string, newStatus: BookingStatus): void {
    const bookingService: BookingService = this.bookingService;
    bookingService.updateBookingStatus(bookingId, newStatus);
    toast.success(`Status atualizado para ${statusConfig[newStatus].label}`);
  }

  public handleDelete(bookingId: string): void {
    const bookingService: BookingService = this.bookingService;
    bookingService.deleteBooking(bookingId);
    toast.success('Agendamento excluído com sucesso');
    this.dialogOpenForBookingId = null; 
  }
}