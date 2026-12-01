/**
 * Store en memoria para serverless (Vercel).
 * En caliente reutiliza la misma instancia; en cold start se reinicia.
 * Suficiente para el prototipo multi-usuario en demos cortas.
 */
function createStore() {
  return {
    alertas: [],
    messages: [
      {
        id: 'm1',
        from: 'sistema',
        text: 'API Contacto Directo lista (Vercel / serverless).',
        at: new Date().toISOString(),
      },
    ],
  };
}

const g = globalThis;
if (!g.__contactoDirectoStore) {
  g.__contactoDirectoStore = createStore();
}

module.exports = {
  getStore() {
    return g.__contactoDirectoStore;
  },
  resetStore() {
    g.__contactoDirectoStore = createStore();
    return g.__contactoDirectoStore;
  },
};
