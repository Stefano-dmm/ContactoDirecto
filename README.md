# Contacto Directo (React Native / Expo)

Prototipo IHC de respuesta ante emergencias según **Fase 5** y el manual de marca.

## Alcance de este prototipo

Incluye:
- Roles: **Afectado**, **Rescatista**, **Admin**
- Home SOS con botón de mantener 3s
- Opción **Usar voz** (mock de transcripción)
- Ficha de Riesgo editable en memoria
- Seguimiento, chat, mapa mock
- Bandeja / detalle / canal del rescatista
- Banner de disponibilidad y fallo de red (heurística H09)

Excluido por ahora (según acuerdo):
- Sistema de gestos
- Grafos / enrutamiento óptimo
- Base de datos real / backend

## Marca (Fase 5)

| Token | Hex |
|---|---|
| Rojo emergencia | `#C72A25` |
| Azul institucional | `#166EC5` |
| Verde disponibilidad | `#297132` |
| Gris carbón | `#272E34` |
| Gris medio | `#979797` |
| Blanco | `#FFFFFF` |

## Cómo correr

```bash
cd contacto-directo-app
npm start
```

Luego abre en Expo Go (Android/iOS) o pulsa `w` para web.

## Nota sobre Figma

El archivo de Figma requiere inicio de sesión; la UI se reconstruyó a partir de **Fase 5.docx** (heurísticas + manual de marca + flujos de silos).
