export type UserRole = 'afectado' | 'rescatista' | 'admin';

export type AlertStatus =
  | 'nueva'
  | 'aceptada'
  | 'en_camino'
  | 'en_chat'
  | 'cerrada';

export type ConnectionMode = 'voz' | 'chat' | 'protocolo_b';

export interface FichaRiesgo {
  nombre: string;
  tipoSangre: string;
  alergias: string[];
  discapacidades: string[];
  medicamentos: string[];
  contactos: { nombre: string; telefono: string }[];
  notas?: string;
}

export interface Alerta {
  id: string;
  titulo: string;
  descripcion: string;
  urgencia: 'alta' | 'media' | 'baja';
  lat: number;
  lng: number;
  etaMinutos: number;
  estado: AlertStatus;
  modo: ConnectionMode;
  ficha: FichaRiesgo;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  from: 'afectado' | 'rescatista' | 'sistema';
  text: string;
  at: string;
}
