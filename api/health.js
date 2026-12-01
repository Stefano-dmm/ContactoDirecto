const { getStore } = require('./_lib/store');
const { send, handleOptions } = require('./_lib/http');

module.exports = (req, res) => {
  if (handleOptions(req, res)) return;
  if (req.method !== 'GET') return send(res, 405, { error: 'Method not allowed' });

  const store = getStore();
  send(res, 200, {
    ok: true,
    alertas: store.alertas.length,
    clients: 0,
    lan: [],
    runtime: 'vercel',
  });
};
