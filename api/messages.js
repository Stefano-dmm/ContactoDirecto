const { getStore } = require('./_lib/store');
const { send, readJson, handleOptions } = require('./_lib/http');

module.exports = async (req, res) => {
  if (handleOptions(req, res)) return;
  const store = getStore();

  if (req.method === 'GET') {
    return send(res, 200, store.messages);
  }

  if (req.method === 'POST') {
    try {
      const body = await readJson(req);
      const text = String(body?.text || '').trim();
      if (!text) return send(res, 400, { error: 'Texto vacío' });
      const msg = {
        id: `m-${Date.now()}`,
        from: body.from || 'sistema',
        text,
        at: new Date().toISOString(),
      };
      store.messages = [...store.messages, msg];
      return send(res, 201, msg);
    } catch {
      return send(res, 400, { error: 'JSON inválido' });
    }
  }

  return send(res, 405, { error: 'Method not allowed' });
};
