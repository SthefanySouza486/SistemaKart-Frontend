import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { LucideAngularModule } from 'lucide-angular';

import { AuthService } from '../../services/auth';
import { BookingService } from '../../services/booking';
import { Booking } from '../../models/booking.model';

import { BookingFormComponent } from '../booking-form/booking-form';
import { BookingListComponent } from '../booking-list/booking-list';
import { PaymentFormComponent } from '../payment-form/payment-form';

type ClientView = 'create' | 'payment' | 'list' | 'sobre';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    BookingFormComponent,
    BookingListComponent,
    PaymentFormComponent,
  ],
  templateUrl: './client-dashboard.html',
})
export class ClientDashboardComponent {
  public authService = inject(AuthService);
  public bookingService = inject(BookingService);

  public view = signal<ClientView>('create');
  public currentBooking = signal<Booking | null>(null);

  public onBookingCreated(booking: Booking): void {
    this.currentBooking.set(booking);
    this.view.set('payment');
  }

  public onPaymentComplete(): void {
    this.currentBooking.set(null);
    this.view.set('list'); 
  }

  public onBackFromPayment(): void {
    this.currentBooking.set(null);
    this.view.set('create');
  }
}