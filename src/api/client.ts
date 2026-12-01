import { Platform } from 'react-native';
import { Alerta, ChatMessage } from '../types';
import { API_PORT, DEFAULT_LAN_HOST } from '../config/network';

let overrideHost: string | null = null;
const hostListeners = new Set<() => void>();

export function onApiHostChange(cb: () => void) {
  hostListeners.add(cb);
  return () => hostListeners.delete(cb);
}

export function setApiHost(host: string) {
  overrideHost = host.trim() || null;
  hostListeners.forEach((cb) => cb());
}

/** Web desplegada (Vercel u otro host) → API same-origin en /api */
export function isHostedWeb(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;
  const host = window.location.hostname;
  if (!host || host === 'localhost' || host === '127.0.0.1') return false;
  return true;
}

/** WebSocket solo en LAN / desarrollo local */
export function supportsWebSocket(): boolean {
  return !isHostedWeb();
}

export function getApiHost(): string {
  if (overrideHost) return overrideHost;

  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.location?.hostname) {
    return window.location.hostname;
  }

  return DEFAULT_LAN_HOST;
}

export function getApiBase(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');
  if (fromEnv) return fromEnv;

  // Vercel / producción web: rutas relativas /api/*
  if (isHostedWeb()) return '';

  return `http://${getApiHost()}:${API_PORT}`;
}

export function getWsUrl(): string {
  return getApiBase().replace(/^http/, 'ws');
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${getApiBase()}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    ...init,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  health: () =>
    request<{
      ok: boolean;
      alertas: number;
      clients: number;
      lan: string[];
      runtime?: string;
    }>('/api/health'),
  getAlertas: () => request<Alerta[]>('/api/alertas'),
  createAlerta: (body: Partial<Alerta>) =>
    request<Alerta>('/api/alertas', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  patchAlerta: (id: string, body: Partial<Alerta>) =>
    request<Alerta>(`/api/alertas/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    }),
  getMessages: () => request<ChatMessage[]>('/api/messages'),
  postMessage: (text: string, from: ChatMessage['from']) =>
    request<ChatMessage>('/api/messages', {
      method: 'POST',
      body: JSON.stringify({ text, from }),
    }),
};
