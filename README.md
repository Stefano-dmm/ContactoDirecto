# Contacto Directo (React Native / Expo)

Prototipo IHC de respuesta ante emergencias según **Fase 5** y el manual de marca.

## Alcance de este prototipo

Incluye:
- Roles: **Afectado**, **Rescatista**, **Admin**
- Home SOS (un toque) + cancelación 5s + seguimiento
- Opción **Usar voz** (mock de transcripción)
- Ficha de Riesgo editable en memoria
- Seguimiento, chat, mapa mock
- Bandeja / detalle / canal del rescatista
- Banner de disponibilidad y fallo de red (heurística H09)
- API REST compartida (LAN local o Vercel serverless)

Excluido por ahora (según acuerdo):
- Sistema de gestos
- Grafos / enrutamiento óptimo
- Base de datos persistente

## Marca (Fase 5)

| Token | Hex |
|---|---|
| Rojo emergencia | `#C72A25` |
| Azul institucional | `#166EC5` |
| Verde disponibilidad | `#297132` |
| Gris carbón | `#272E34` |
| Gris medio | `#979797` |
| Blanco | `#FFFFFF` |

## Desarrollo local (LAN)

Terminal 1 — API + WebSocket:

```bash
cd contacto-directo-app
npm run server
```

Terminal 2 — app:

```bash
npm start
```

Abre Expo Go o pulsa `w` para web. El cliente apunta a `http://<IP>:3001/api`.

## Desplegar en Vercel

1. Conecta el repo `Stefano-dmm/ContactoDirecto` en [vercel.com](https://vercel.com).
2. Root Directory: raíz del proyecto (donde está `package.json`).
3. Build Command: `npm run build:web` (ya en `vercel.json`).
4. Output Directory: `dist`.
5. Deploy.

La web estática sale de `expo export -p web`. Las rutas serverless viven en `/api/*` (health, alertas, messages). En producción el cliente usa **same-origin** `/api` y **polling** (Vercel no sostiene WebSocket).

CLI:

```bash
npx vercel
npx vercel --prod
```

Probar API tras el deploy:

```text
https://TU-PROYECTO.vercel.app/api/health
```

### Nota sobre el store en Vercel

El estado de alertas/mensajes está en memoria del proceso serverless. Sirve para demos; un cold start o otra instancia puede “olvidar” datos. Para persistencia real haría falta Redis/Upstash o una DB.

## Variable opcional

- `EXPO_PUBLIC_API_URL` — fuerza la base de la API (útil si separas front y API).
