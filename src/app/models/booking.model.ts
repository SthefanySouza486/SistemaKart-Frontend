export type BookingStatus = 'pendente' | 'confirmado' | 'cancelado' | 'concluido';
export type RaceType = 'individual' | 'grupo' | 'campeonato';
export type PaymentStatus = 'pendente' | 'pago' | 'falhou';

export interface PaymentInfo {
  status: PaymentStatus;
  metodo?: string;
  valorTotal: number;
  valorAdiantamento: number;
  valorRestante: number;
  dataPagamento?: string;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  data: string;
  horario: string;
  quantidadePessoas: number;
  tipoCorreida: RaceType;
  observacoes: string;
  status: BookingStatus;
  pagamento: PaymentInfo;
  criadoEm: string;
}