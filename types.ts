
export interface Plan {
  id: string;
  name: string;
  price: string;
  featured?: boolean;
  features: string[];
  note: string;
  vehicleType?: 'Carro' | 'Moto';
}

export interface FormData {
  nome: string;
  telefone: string;
  email: string;
  veiculo: string;
  plano: string;
  obs: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
