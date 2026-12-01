const { getStore } = require('../_lib/store');
const { send, readJson, handleOptions } = require('../_lib/http');

const fichaDemo = {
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

module.exports = async (req, res) => {
  if (handleOptions(req, res)) return;
  const store = getStore();

  if (req.method === 'GET') {
    return send(res, 200, store.alertas);
  }

  if (req.method === 'POST') {
    try {
      const body = await readJson(req);
      const nueva = {
        id: body.id || `A-${Math.floor(1000 + Math.random() * 9000)}`,
        titulo: body.titulo || 'Alerta de emergencia',
        descripcion: body.descripcion || 'Nueva solicitud de ayuda',
        urgencia: body.urgencia || 'alta',
        lat: body.lat ?? 10.4806,
        lng: body.lng ?? -66.9036,
        etaMinutos: body.etaMinutos ?? 7,
        estado: body.estado || 'nueva',
        modo: body.modo || 'voz',
        ficha: body.ficha || fichaDemo,
        createdAt: body.createdAt || new Date().toISOString(),
      };
      store.alertas = [nueva, ...store.alertas];
      store.messages = [
        ...store.messages,
        {
          id: `sys-${Date.now()}`,
          from: 'sistema',
          text: `Nueva alerta ${nueva.id}: ${nueva.titulo}`,
          at: new Date().toISOString(),
        },
      ];
      return send(res, 201, nueva);
    } catch {
      return send(res, 400, { error: 'JSON inválido' });
    }
  }

  return send(res, 405, { error: 'Method not allowed' });
};
