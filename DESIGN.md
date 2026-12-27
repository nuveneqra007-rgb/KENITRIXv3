# DESIGN.md — KINETIX v3 Plus Premium

## 1. Dirección Visual: Performance Lab / Suiza Atlética

Evolución flagship de KINETIX para República Dominicana inspirada en **Momentous** (autoridad clínica), **On** (precisión modular suiza), **The Feed** (arquitectura multi-marca por objetivo), **Seed** (claridad científica) y **WHOOP** (telemetría tabular).

### Reglas inviolables
- **Dominio real manda:** originalidad verificable en RD, dosis calculadas por peso corporal, costo exacto por porción (`RD$/porción`) y logística clara (Santo Domingo 24 h / Interior MetroPac & Caribe Tours).
- **Cero AI slop:** sin violetas ni neones, sin tarjetas burbuja (`rounded-2xl`/`3xl`), sin kickers/eyebrows encima de titulares, sin textos con gradiente, sin iconos emoji ni datos inventados.
- **Bordes iguales:** contenedor único `max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12` de extremo a extremo.
- **Un momento insignia en Home:** el escenario **Protocolo 24h** en Obsidiana Lab (`#111214`), sin ruido de animaciones en cada sección.

## 2. Tokens Cromáticos

| Token | Valor | Rol |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F4F2EE` | Lienzo principal (*Alabastro Técnico*) |
| `--bg-surface` | `#FFFFFF` | Fichas técnicas, Buy Box, tablas clínicas |
| `--bg-stage` | `#EAE6DF` | Pedestal piedra de producto y tabs |
| `--bg-obsidian` | `#111214` | Bandas de laboratorio (Protocolo 24h, Footer) |
| `--bg-obsidian-2` | `#191B1F` | Superficie secundaria en modo oscuro |
| `--border-hairline` | `#DDD8CE` | Líneas divisorias suizas `1px` |
| `--border-strong` | `#C4BDB1` | Borde activo/hover |
| `--border-obsidian` | `#272A30` | Divisores `1px` en Obsidiana |
| `--ink-primary` | `#121211` | Tinta principal |
| `--ink-secondary` | `#57534E` | Texto secundario |
| `--ink-muted` | `#78716C` | Metadatos y pies técnicos |
| `--accent` | `#A81D27` | **Carmesí Señal** — único acento de acción |
| `--accent-hover` | `#87151E` | Hover del CTA primario |
| `--status-verified` | `#157347` | Sello *Original Verificado* y stock disponible |
| `--status-warn` | `#B45309` | Stock bajo (`<= 10`) y cafeína alta (`300 mg`) |

## 3. Tipografía (`next/font/google`)
- **Display:** `Archivo` (`700, 800, 900`, tracking `-0.03em`)
- **UI / Lectura:** `Inter` (`400, 500, 600`)
- **Datos / Telemetría:** `JetBrains Mono` (`400, 500, 600`, `font-variant-numeric: tabular-nums`)

## 4. Micro-Ingeniería (`emil-design-eng`)
- Curvas: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- Botones: `transition: transform 160ms var(--ease-out)` y `:active { transform: scale(0.97); }`.
- Prohibido `transition: all` y entradas desde `scale(0)` (mínimo `scale(0.95)` + `opacity: 0`).
- Paleta `Cmd/Ctrl + K`: apertura instantánea (`0ms`) por ser acción de teclado de alta frecuencia.
- `@media (hover: hover) and (pointer: fine)` en elevaciones hover y `@media (prefers-reduced-motion: reduce)` completo.
