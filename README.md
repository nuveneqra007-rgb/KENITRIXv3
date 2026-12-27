<div align="center">
  <img src="docs/preview-hero.png" alt="KINETIX Lab RD v3 Plus Premium — Preview Flagship" width="100%" />

  <br />
  <br />

  <img src="https://img.shields.io/badge/KINETIX_v3-PLUS_PREMIUM-A81D27?style=for-the-badge&labelColor=111214" alt="KINETIX v3 Plus Premium" />
  <img src="https://img.shields.io/badge/Next.js-16_App_Router-111214?style=for-the-badge&logo=nextdotjs&logoColor=F4F2EE" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-111214?style=for-the-badge&logo=react&logoColor=F4F2EE" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5_Strict-111214?style=for-the-badge&logo=typescript&logoColor=F4F2EE" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-111214?style=for-the-badge&logo=tailwindcss&logoColor=F4F2EE" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Security-CSP_%2B_HSTS-157347?style=for-the-badge&logo=vercel&logoColor=FFFFFF&labelColor=111214" alt="CSP + HSTS" />
</div>

---

## KINETIX Lab RD v3 — Flagship Multi-Marca de Suplementación Original

Evolución **Plus Premium** diseñada bajo dirección de arte **Performance Lab / Suiza Atlética** (*Alabastro Técnico* `#F4F2EE` · *Obsidiana Lab* `#111214` · *Carmesí Señal* `#A81D27`), inspirada en referentes globales como **Momentous**, **On**, **The Feed**, **Seed** y **WHOOP**.

Arquitectura multi-ruta en **Next.js 16 App Router** con SEO real por producto, diagnóstico clínico de protocolos, comparador técnico lado a lado, verificador de lotes para República Dominicana y checkout híbrido RD.

---

### Vitrina Visual de Módulos Reales

<table>
  <tr>
    <td width="50%">
      <img src="docs/preview-protocolo-24h.png" alt="Protocolo 24h en Obsidiana Lab" width="100%" />
      <p align="center"><strong>Momento Insignia · Protocolo 24h</strong> — Tabs <code>clip-path</code> por ventana fisiológica (07:00 → 22:30) con costo diario en <code>RD$</code>.</p>
    </td>
    <td width="50%">
      <img src="docs/preview-comparador.png" alt="Comparador Técnico de Fórmulas" width="100%" />
      <p align="center"><strong>Comparador Técnico (hasta 3 SKUs)</strong> — Contraste directo de <code>RD$/porción</code>, cafeína, lactosa y dosis activa.</p>
    </td>
  </tr>
</table>

---

### Arquitectura Multi-Ruta & Experiencia de Conversión

| Ruta | Propósito | Capacidades clave |
| :--- | :--- | :--- |
| **`/`** | Home Flagship | Hero con escenario interactivo de 4 pilares, **Protocolo 24h** en Obsidiana, índice por objetivo con fotografía editorial, auditoría anti-falsificación y escala de ahorro. |
| **`/catalogo`** | Catálogo Técnico (12 SKUs) | Filtros combinables por categoría, objetivo, marca (8 marcas reales), nivel de cafeína y tolerancia a lactosa + orden por menor `RD$/porción` + **Comparador lado a lado**. |
| **`/producto/[slug]`** | PDP Flagship (SSG + JSON-LD) | Buy Box con costo por porción en vivo, toggle **Compra única vs. Reposición 30 días (−12 %)**, tabs `clip-path` y **Calculadora de Dosis por peso (`lb`/`kg`)**. |
| **`/protocolo`** | Laboratorio de Protocolos | **Diagnóstico de 4 pasos** con regla nocturna anti-cafeína (`> 7 PM`) y filtro sin lactosa + **Stack Workbench manual** de 3 módulos con ahorro progresivo (`−10 %` / `−15 %`). |
| **`/autenticidad`** | Garantía Original RD | **Verificador interactivo de lotes** de inventario RD (`KX-ON-2609`, `KX-DYM-2611`, `KX-ISO-2612`, `KX-NOW-2610`), guía física de 4 sellos y FAQ acordeón fluido. |
| **`/checkout`** | Checkout Híbrido RD | Cálculo de envío por zona (*Gran Santo Domingo 24 h*, *Santiago*, *Interior MetroPac/Caribe Tours*), envío gratis desde `RD$3,500`, orden `KX-2026-XXXX` y cierre directo por WhatsApp. |

---

### Ingeniería, Micro-Interacciones & Blindaje de Producción

| Área | Implementación |
| :--- | :--- |
| **Sistema de Diseño** | Documentado en [`DESIGN.md`](DESIGN.md) · Tipografía `Archivo` + `Inter` + `JetBrains Mono` (`tabular-nums`) · Cero violetas ni cajas decorativas innecesarias. |
| **Micro-Ingeniería (60 FPS)** | Curvas `cubic-bezier(0.23, 1, 0.32, 1)`, presión táctil `:active { scale(0.97) }`, tabs con `clip-path`, paleta `⌘K` instantánea (`0 ms`), `@media (hover: hover)` y `prefers-reduced-motion`. |
| **SEO & Datos Estructurados** | `generateStaticParams` en los 12 productos, `metadataBase`, `sitemap.xml` dinámico y JSON-LD `Store` + `Product` (`DOP`). |
| **Seguridad HTTP** | `Content-Security-Policy`, `Strict-Transport-Security` (2 años + preload), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `COOP`, `CORP` y `Permissions-Policy` en [`next.config.ts`](next.config.ts). |

---

### Desarrollo Local

```bash
npm install
npm run dev      # http://localhost:3002
npm run lint     # ESLint 9 + reglas React 19
npm run build    # Build de producción (20 rutas estáticas/SSG + dinámicas)
```

Variables opcionales (`.env.local`):
```bash
NEXT_PUBLIC_WHATSAPP_PHONE=18096314386
NEXT_PUBLIC_SITE_URL=https://kenitrix-v3.vercel.app
```
