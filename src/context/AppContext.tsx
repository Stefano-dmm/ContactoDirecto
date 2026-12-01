import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { chatInicial, fichaDemo } from '../data/mock';
import {
  api,
  getWsUrl,
  isHostedWeb,
  onApiHostChange,
  supportsWebSocket,
} from '../api/client';
import {
  Alerta,
  ChatMessage,
  ConnectionMode,
  FichaRiesgo,
  UserRole,
} from '../types';

interface AppState {
  role: UserRole | null;
  setRole: (role: UserRole | null) => void;
  ficha: FichaRiesgo;
  setFicha: (ficha: FichaRiesgo) => void;
  alertas: Alerta[];
  alertaActiva: Alerta | null;
  activarAlerta: (modo: ConnectionMode, descripcion?: string) => Promise<void>;
  aceptarAlerta: (id: string) => Promise<void>;
  actualizarEstado: (id: string, estado: Alerta['estado']) => Promise<void>;
  messages: ChatMessage[];
  sendMessage: (text: string, from: ChatMessage['from']) => Promise<void>;
  online: boolean;
  setOnline: (v: boolean) => void;
  gpsOk: boolean;
  setGpsOk: (v: boolean) => void;
  serverOk: boolean;
  serverInfo: string;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole | null>(null);
  const [ficha, setFicha] = useState<FichaRiesgo>(fichaDemo);
  const [alertas, setAlertas] = useState<Alerta[]>([]);
  const [alertaActiva, setAlertaActiva] = useState<Alerta | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(chatInicial);
  const [online, setOnline] = useState(true);
  const [gpsOk, setGpsOk] = useState(true);
  const [serverOk, setServerOk] = useState(false);
  const [serverInfo, setServerInfo] = useState('Conectando al servidor…');
  const [hostTick, setHostTick] = useState(0);
  const wsRef = useRef<WebSocket | null>(null);
  const alertaActivaId = useRef<string | null>(null);

  useEffect(() => onApiHostChange(() => setHostTick((n) => n + 1)), []);

  useEffect(() => {
    alertaActivaId.current = alertaActiva?.id ?? null;
  }, [alertaActiva]);

  const applyAlertas = useCallback((list: Alerta[]) => {
    setAlertas(list);
    if (alertaActivaId.current) {
      const current = list.find((a) => a.id === alertaActivaId.current);
      if (current) setAlertaActiva(current);
    }
  }, []);

  const syncFromServer = useCallback(async () => {
    try {
      const health = await api.health();
      setServerOk(true);
      if (health.runtime === 'vercel' || isHostedWeb()) {
        setServerInfo(`API Vercel OK · ${health.alertas} alerta(s)`);
      } else {
        const lan = health.lan?.length ? health.lan.join(', ') : 'localhost';
        setServerInfo(`Servidor OK · ${health.clients} cliente(s) · LAN: ${lan}`);
      }
      const [a, m] = await Promise.all([api.getAlertas(), api.getMessages()]);
      applyAlertas(a);
      setMessages(m);
    } catch {
      setServerOk(false);
      setServerInfo(
        isHostedWeb()
          ? 'Sin API en Vercel. Revisa el deploy de /api.'
          : 'Sin servidor. Ejecuta: npm run server'
      );
    }
  }, [applyAlertas]);

  useEffect(() => {
    syncFromServer();

    let closed = false;
    let retry: ReturnType<typeof setTimeout> | null = null;
    const useWs = supportsWebSocket();

    const connect = () => {
      if (closed || !useWs) return;
      try {
        const ws = new WebSocket(getWsUrl());
        wsRef.current = ws;

        ws.onopen = () => {
          setServerOk(true);
          setServerInfo((prev) =>
            prev.startsWith('Sin servidor') ? 'WebSocket conectado' : prev
          );
        };

        ws.onmessage = (ev) => {
          try {
            const msg = JSON.parse(String(ev.data)) as {
              event: string;
              payload: unknown;
            };
            if (msg.event === 'alertas') {
              applyAlertas(msg.payload as Alerta[]);
            }
            if (msg.event === 'messages') {
              setMessages(msg.payload as ChatMessage[]);
            }
            if (msg.event === 'hello') {
              const hello = msg.payload as { clients?: number; lan?: string[] };
              const lan = hello.lan?.length ? hello.lan.join(', ') : 'localhost';
              setServerOk(true);
              setServerInfo(
                `Servidor OK · ${hello.clients ?? '?'} cliente(s) · LAN: ${lan}`
              );
            }
          } catch {
            // ignore malformed
          }
        };

        ws.onclose = () => {
          setServerOk(false);
          setServerInfo('Reconectando al servidor…');
          retry = setTimeout(connect, 2000);
        };

        ws.onerror = () => {
          ws.close();
        };
      } catch {
        setServerOk(false);
        retry = setTimeout(connect, 2000);
      }
    };

    if (useWs) connect();

    // En Vercel no hay WS: polling más frecuente. En LAN el WS cubre lo real-time.
    const pollMs = useWs ? 8000 : 2500;
    const poll = setInterval(syncFromServer, pollMs);

    return () => {
      closed = true;
      if (retry) clearTimeout(retry);
      clearInterval(poll);
      wsRef.current?.close();
    };
  }, [syncFromServer, hostTick, applyAlertas]);

  const activarAlerta = useCallback(
    async (modo: ConnectionMode, descripcion?: string) => {
      const draft: Partial<Alerta> = {
        titulo:
          modo === 'protocolo_b'
            ? 'Protocolo B — despacho autónomo'
            : 'Alerta de emergencia',
        descripcion:
          descripcion ||
          (modo === 'voz'
            ? 'Activación por voz (mock de transcripción).'
            : 'Activación por pulsación prolongada.'),
        urgencia: 'alta',
        lat: 10.4806,
        lng: -66.9036,
        etaMinutos: 7,
        estado: modo === 'protocolo_b' ? 'en_camino' : 'nueva',
        modo,
        ficha,
      };

      try {
        const nueva = await api.createAlerta(draft);
        setAlertaActiva(nueva);
        setAlertas((prev) => {
          if (prev.some((a) => a.id === nueva.id)) return prev;
          return [nueva, ...prev];
        });
      } catch {
        const local: Alerta = {
          id: `A-${Math.floor(1000 + Math.random() * 9000)}`,
          titulo: draft.titulo!,
          descripcion: draft.descripcion!,
          urgencia: 'alta',
          lat: 10.4806,
          lng: -66.9036,
          etaMinutos: 7,
          estado: draft.estado as Alerta['estado'],
          modo,
          ficha,
          createdAt: new Date().toISOString(),
        };
        setAlertas((prev) => [local, ...prev]);
        setAlertaActiva(local);
        setServerOk(false);
        setServerInfo('Alerta solo local (servidor no disponible)');
      }
    },
    [ficha]
  );

  const aceptarAlerta = useCallback(async (id: string) => {
    try {
      const updated = await api.patchAlerta(id, {
        estado: 'aceptada',
        etaMinutos: 6,
      });
      setAlertas((prev) => prev.map((a) => (a.id === id ? updated : a)));
      setAlertaActiva((prev) => (prev?.id === id ? updated : prev));
    } catch {
      setAlertas((prev) =>
        prev.map((a) =>
          a.id === id ? { ...a, estado: 'aceptada', etaMinutos: 6 } : a
        )
      );
    }
  }, []);

  const actualizarEstado = useCallback(
    async (id: string, estado: Alerta['estado']) => {
      try {
        const updated = await api.patchAlerta(id, { estado });
        setAlertas((prev) => prev.map((a) => (a.id === id ? updated : a)));
        setAlertaActiva((prev) => (prev?.id === id ? updated : prev));
      } catch {
        setAlertas((prev) =>
          prev.map((a) => (a.id === id ? { ...a, estado } : a))
        );
        setAlertaActiva((prev) =>
          prev?.id === id ? { ...prev, estado } : prev
        );
      }
    },
    []
  );

  const sendMessage = useCallback(
    async (text: string, from: ChatMessage['from']) => {
      try {
        await api.postMessage(text, from);
        // Refresco inmediato útil en Vercel (sin WS)
        if (!supportsWebSocket()) {
          const m = await api.getMessages();
          setMessages(m);
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          { id: `m-${Date.now()}`, from, text, at: new Date().toISOString() },
        ]);
      }
    },
    []
  );

  const value = useMemo<AppState>(
    () => ({
      role,
      setRole,
      ficha,
      setFicha,
      alertas,
      alertaActiva,
      activarAlerta,
      aceptarAlerta,
      actualizarEstado,
      messages,
      sendMessage,
      online,
      setOnline,
      gpsOk,
      setGpsOk,
      serverOk,
      serverInfo,
    }),
    [
      role,
      ficha,
      alertas,
      alertaActiva,
      activarAlerta,
      aceptarAlerta,
      actualizarEstado,
      messages,
      sendMessage,
      online,
      gpsOk,
      serverOk,
      serverInfo,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de AppProvider');
  return ctx;
}
