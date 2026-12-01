const http = require('http');
const express = require('express');
const cors = require('cors');
const { WebSocketServer } = require('ws');
const os = require('os');

const PORT = Number(process.env.PORT || 3001);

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

/** @type {any[]} */
let alertas = [];
/** @type {any[]} */
let messages = [
  {
    id: 'm1',
    from: 'sistema',
    text: 'Servidor de Contacto Directo listo en la red local.',
    at: new Date().toISOString(),
  },
];

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

function broadcast(event, payload) {
  const data = JSON.stringify({ event, payload });
  wss.clients.forEach((client) => {
    if (client.readyState === 1) client.send(data);
  });
}

function lanAddresses() {
  const nets = os.networkInterfaces();
  const out = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) out.push(net.address);
    }
  }
  return out;
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    alertas: alertas.length,
    clients: wss.clients.size,
    lan: lanAddresses(),
  });
});

app.get('/api/alertas', (_req, res) => {
  res.json(alertas);
});

app.post('/api/alertas', (req, res) => {
  const body = req.body || {};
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
  alertas = [nueva, ...alertas];
  const sysMsg = {
    id: `sys-${Date.now()}`,
    from: 'sistema',
    text: `Nueva alerta ${nueva.id}: ${nueva.titulo}`,
    at: new Date().toISOString(),
  };
  messages = [...messages, sysMsg];
  broadcast('alertas', alertas);
  broadcast('messages', messages);
  res.status(201).json(nueva);
});

app.patch('/api/alertas/:id', (req, res) => {
  const { id } = req.params;
  const idx = alertas.findIndex((a) => a.id === id);
  if (idx < 0) return res.status(404).json({ error: 'No encontrada' });
  alertas[idx] = { ...alertas[idx], ...req.body, id };
  alertas = [...alertas];
  broadcast('alertas', alertas);
  res.json(alertas[idx]);
});

app.get('/api/messages', (_req, res) => {
  res.json(messages);
});

app.post('/api/messages', (req, res) => {
  const msg = {
    id: `m-${Date.now()}`,
    from: req.body?.from || 'sistema',
    text: String(req.body?.text || '').trim(),
    at: new Date().toISOString(),
  };
  if (!msg.text) return res.status(400).json({ error: 'Texto vacío' });
  messages = [...messages, msg];
  broadcast('messages', messages);
  res.status(201).json(msg);
});

app.post('/api/reset', (_req, res) => {
  alertas = [];
  messages = [
    {
      id: `sys-${Date.now()}`,
      from: 'sistema',
      text: 'Estado reiniciado en el servidor.',
      at: new Date().toISOString(),
    },
  ];
  broadcast('alertas', alertas);
  broadcast('messages', messages);
  res.json({ ok: true });
});

wss.on('connection', (socket) => {
  socket.send(JSON.stringify({ event: 'alertas', payload: alertas }));
  socket.send(JSON.stringify({ event: 'messages', payload: messages }));
  socket.send(
    JSON.stringify({
      event: 'hello',
      payload: { clients: wss.clients.size, lan: lanAddresses() },
    })
  );
});

server.listen(PORT, '0.0.0.0', () => {
  const lans = lanAddresses();
  console.log(`\n🚑 Contacto Directo API en puerto ${PORT}`);
  console.log(`   Local:   http://localhost:${PORT}/api/health`);
  lans.forEach((ip) => {
    console.log(`   Red LAN: http://${ip}:${PORT}/api/health`);
    console.log(`   App web: http://${ip}:8081  (Expo)`);
  });
  console.log('');
});
