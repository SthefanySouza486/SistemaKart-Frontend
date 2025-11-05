export type UserType = 'cliente' | 'funcionario';

export interface User {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  tipo: UserType;
}