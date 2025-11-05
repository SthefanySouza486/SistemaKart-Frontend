import { Component, inject, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { toast } from 'ngx-sonner';

import { BookingService } from '../../services/booking';
import { Booking } from '../../models/booking.model';

@Component({
  selector: 'app-payment-form',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    LucideAngularModule,
  ],
  templateUrl: './payment-form.html',
})
export class PaymentFormComponent {
  @Input() booking!: Booking; 
  @Output() paymentComplete = new EventEmitter<void>();
  @Output() back = new EventEmitter<void>(); 

  private bookingService = inject(BookingService);

  public isProcessing = false;

  public onSubmit(): void {
    this.isProcessing = true;

    setTimeout(() => {
      this.bookingService.updatePaymentInfo(this.booking.id, {
        status: 'pago',
        metodo: 'PIX',
        valorTotal: this.booking.pagamento.valorTotal,
        valorAdiantamento: this.booking.pagamento.valorAdiantamento,
        valorRestante: this.booking.pagamento.valorRestante,
        dataPagamento: new Date().toISOString(),
      });

      this.isProcessing = false;
      toast.success('Pagamento realizado com sucesso!');

      this.paymentComplete.emit();
    }, 2000);
  }

  public onBack(): void {
    this.back.emit();
  }

  public copyPixKey(): void {
    const pixKey = 'kartodromospeedrace@pix.com.br';
    navigator.clipboard.writeText(pixKey); 
    toast.success('Chave PIX copiada!');
  }
}