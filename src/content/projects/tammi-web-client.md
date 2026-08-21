---
title: "Tammi — Reservas Online"
description: "Web de reservas para un salón de belleza: landing con catálogo de servicios y turnos online sin necesidad de crear cuenta."
pubDate: 2026-08-15
emoji: "💇"
tags: ["React", "Vite", "TypeScript"]
link: "https://tammi-beauty-salon.vercel.app/"
repo: "https://github.com/beauty-booking-app/web-client"
---

# Tammi — Reservas Online

Web app para un salón de belleza de barrio: landing con catálogo de servicios y sistema de reservas de turnos online sin necesidad de crear cuenta. No tiene base de datos ni backend propio: consume una API REST externa que es la fuente de verdad.

## Características

- Landing con hero, catálogo interactivo por categoría (corte unisex, tratamientos capilares, color y uñas), sección "nosotras" y contacto.
- Reserva de turnos con wizard de 3 pasos: selección de servicios, fecha y horario según la disponibilidad real del backend, y datos de contacto.
- Reserva anónima firmada con un token propio del navegador (HMAC compartido con el backend).
- Mis turnos: consulta por código con reprogramación y cancelación verificando email o teléfono.
- Rutas con lazy loading y estado global liviano para los servicios seleccionados.

## Detalles técnicos

- React 19 + Vite (SPA) con React Router v7.
- React Hook Form + Zod para el formulario del wizard y su validación.
- Tailwind CSS 4 vía plugin de Vite y Lucide React para íconos.
- Fuentes self-hosteadas con @fontsource (Fraunces + Nunito Sans variables).

## Resultado

Un flujo de reserva simple y sin fricción apto para todo el público.
