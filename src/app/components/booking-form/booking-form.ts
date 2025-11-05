import { Component, inject, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { toast } from 'ngx-sonner';

import { AuthService } from '../../services/auth';
import { BookingService } from '../../services/booking';
import { Booking, RaceType } from '../../models/booking.model';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
  ],
  templateUrl: './booking-form.html',
})
export class BookingFormComponent implements OnInit {
  @Output() bookingCreated = new EventEmitter<Booking>();

  private authService = inject(AuthService);
  public bookingService = inject(BookingService); 

  public data = '';
  public horario = '';
  public quantidadePessoas = 5; 
  public tipoCorreida: RaceType = 'grupo';
  public observacoes = '';

  public availableTimes: string[] = [];
  public preco = 0;
  public adiantamento = 0;

  ngOnInit() {
    this.updatePreco();
  }

  public onDataChange(): void {
    if (this.data) {
      const selectedDate = new Date(this.data + 'T12:00:00'); 
      const dayOfWeek = selectedDate.getUTCDay(); 
      const times: string[] = this.bookingService.getAvailableTimesForDay(dayOfWeek);
      this.availableTimes = times;

      if (this.horario && !times.includes(this.horario)) {
        this.horario = ''; 
      }
    } else {
      this.availableTimes = [];
      this.horario = '';
    }
  }

  public updatePreco(): void {
    const precoCalculado: number = this.bookingService.calculateBookingPrice(this.quantidadePessoas);
    const adiantamentoCalculado: number = this.bookingService.calculateDepositPrice();
    this.preco = precoCalculado;
    this.adiantamento = adiantamentoCalculado;
  }

  public onQuantidadeChange(): void {
    if (this.quantidadePessoas < 5) {
      this.quantidadePessoas = 5;
      toast.warning('Quantidade mínima é 5 pessoas');
    } else if (this.quantidadePessoas > 10) {
      this.quantidadePessoas = 10;
      toast.warning('Quantidade máxima é 10 pessoas');
    }
    this.updatePreco();
  }

  public onSubmit(): void {
    if (!this.data || !this.horario || !this.quantidadePessoas) {
      toast.error('Preencha todos os campos obrigatórios');
      return;
    }

    if (this.quantidadePessoas < 5 || this.quantidadePessoas > 10) {
      toast.error('A quantidade de pessoas deve ser entre 5 e 10');
      return;
    }

    const dataAgendamento = new Date(this.data + 'T' + this.horario);
    const agora = new Date();

    if (dataAgendamento < agora) {
      toast.error('A data e horário devem ser no futuro');
      return;
    }

    const isAvailable: boolean = this.bookingService.isTimeSlotAvailable(this.data, this.horario);
    if (!isAvailable) {
      toast.error('Este horário já está reservado.');
      return;
    }

    const user = this.authService.user(); 
    if (!user) {
      toast.error('Usuário não autenticado');
      return;
    }

    const newBooking: Booking = this.bookingService.createBooking({
      userId: user.id,
      userName: user.nome,
      userEmail: user.email,
      userPhone: user.telefone,
      data: this.data,
      horario: this.horario,
      quantidadePessoas: this.quantidadePessoas,
      tipoCorreida: this.tipoCorreida,
      observacoes: this.observacoes,
      status: 'pendente',
      pagamento: {
        status: 'pendente',
        valorTotal: this.preco,
        valorAdiantamento: this.adiantamento,
        valorRestante: this.preco - this.adiantamento,
      },
    });

    toast.success('Agendamento criado! Prossiga para o pagamento.');

    this.bookingCreated.emit(newBooking);
  }

  public getDayName(data: string): string {
    if (!data) return '';
    const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    const selectedDate = new Date(data + 'T12:00:00');
    return days[selectedDate.getUTCDay()];
  }

  public getToday(): string {
    return new Date().toISOString().split('T')[0];
  }
}