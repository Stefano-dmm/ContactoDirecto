const { getStore } = require('../_lib/store');
const { send, readJson, handleOptions } = require('../_lib/http');

module.exports = async (req, res) => {
  if (handleOptions(req, res)) return;
  const store = getStore();
  const id = req.query.id;

  if (req.method !== 'PATCH') {
    return send(res, 405, { error: 'Method not allowed' });
  }

  const idx = store.alertas.findIndex((a) => a.id === id);
  if (idx < 0) return send(res, 404, { error: 'No encontrada' });

  try {
    const body = await readJson(req);
    store.alertas[idx] = { ...store.alertas[idx], ...body, id };
    store.alertas = [...store.alertas];
    return send(res, 200, store.alertas[idx]);
  } catch {
    return send(res, 400, { error: 'JSON inválido' });
  }
};
