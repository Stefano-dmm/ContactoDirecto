import { Alerta, ChatMessage, FichaRiesgo } from '../types';

export const fichaDemo: FichaRiesgo = {
  nombre: 'Stefano Di Michelangelo',
  tipoSangre: 'O+',
  alergias: ['Penicilina'],
  discapacidades: [],
  medicamentos: ['Ninguno permanente'],
  contactos: [
    { nombre: 'Contacto familiar', telefono: '+58 412-0000000' },
    { nombre: 'Emergencia pública', telefono: '911' },
  ],
  notas: 'Prefiere comunicación por voz si está consciente.',
};

export const alertasIniciales: Alerta[] = [
  {
    id: 'A-1042',
    titulo: 'Posible accidente de tránsito',
    descripcion: 'Usuario reportó impacto y dificultad para moverse.',
    urgencia: 'alta',
    lat: 10.4806,
    lng: -66.9036,
    etaMinutos: 8,
    estado: 'nueva',
    modo: 'voz',
    ficha: fichaDemo,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'A-1038',
    titulo: 'Malestar en zona remota',
    descripcion: 'Señal débil. Se preparó respaldo por SMS/Protocolo B.',
    urgencia: 'media',
    lat: 10.5,
    lng: -66.85,
    etaMinutos: 14,
    estado: 'aceptada',
    modo: 'chat',
    ficha: {
      ...fichaDemo,
      nombre: 'Andrés Miquilena',
      tipoSangre: 'A-',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
  },
];

export const chatInicial: ChatMessage[] = [
  {
    id: 'm1',
    from: 'sistema',
    text: 'Alerta registrada. Buscando unidad disponible…',
    at: new Date().toISOString(),
  },
];
