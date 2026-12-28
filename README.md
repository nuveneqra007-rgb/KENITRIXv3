<div align="center">

<img src="docs/preview-hero.png" alt="KINETIX v3 — Hero Escultórico Centrado y Tienda Monocroma" width="100%" />

# KINETIX · Direct (`v3`)

**Tienda Directa Multi-Página en Next.js 16 con Comparador por Porción**  
Dirección visual **Pure Monochrome Gallery** (`#FBFBF9` · `#F1F1EC` · `#0E0E0E` · `DM Sans` + `Inter`)

[![Next.js 16](https://img.shields.io/badge/Next.js-16-0E0E0E?style=for-the-badge&logo=nextdotjs&logoColor=FFFFFF)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-0E0E0E?style=for-the-badge&logo=react&logoColor=FFFFFF)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-0E0E0E?style=for-the-badge&logo=typescript&logoColor=FFFFFF)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0E0E0E?style=for-the-badge&logo=tailwindcss&logoColor=FFFFFF)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-0E0E0E?style=for-the-badge&logo=vercel&logoColor=FFFFFF)](https://vercel.com/)

</div>

---

## Vitrina Real · Página de Producto SEO & Móvil

<table>
  <tr>
    <td width="72%" valign="top">
      <img src="docs/preview-pdp.png" alt="Página de Producto SEO con ahorro real por volumen" width="100%" />
    </td>
    <td width="28%" valign="top">
      <img src="docs/preview-mobile.png" alt="Vista móvil 390px KINETIX v3" width="100%" />
    </td>
  </tr>
</table>

---

## Arquitectura e Interacciones Destacadas

| Módulo | Implementación |
|---|---|
| **Hero Escultórico Centrado** | Composición simétrica sin cajas con 3 envases reales en profundidad sobre horizonte continuo y animación *Family Reveal* (`100% GPU`). |
| **Catálogo Directo `Grilla \| Lista`** | Integrado directo en la Home con buscador `/`, tabs con contador, cálculo real de **ahorro por volumen** (`−16%` / `−26% / serv`) y duración en meses. |
| **Comparador `CompareDock`** | Barra flotante con miniaturas reales que destaca automáticamente el **mejor costo por servicio** y abre tabla comparativa lado a lado (hasta 3 fórmulas). |
| **Rutas SEO Static-Generated (`20/20`)** | Páginas dedicadas `/producto/[slug]` generadas estáticamente (`generateStaticParams`), búsqueda global `⌘K`, carrito persistente y `/checkout` directo por WhatsApp. |
| **Activos & Accesibilidad** | Envases WebP RGBA limpios sin sellos de tienda ni `mix-blend-multiply`, cero `font-mono` y soporte completo `prefers-reduced-motion`. |

---

## Desarrollo Local

```bash
npm install
npm run dev      # Servidor local Next.js (puerto 3000)
npm run build    # Build de producción (20 rutas estáticas)
```
