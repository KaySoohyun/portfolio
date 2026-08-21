---
title: "Random Dreams"
description: "Plataforma con 6 productos, formulario dinámico y generación asíncrona por IA (texto + imagen descargable)."
pubDate: 2026-08-01
emoji: "🌙"
tags: ["Next.js", "IA", "Trigger.dev"]
link: "https://app-random-dreams.vercel.app"
repo: "https://github.com/KaySoohyun/random-dreams"
---

# Random Dreams

Plataforma donde el usuario elige entre 6 productos, completa un formulario dinámico configurable por producto, confirma el pedido y una API de IA genera un resultado (texto + imagen) descargable. La generación es asíncrona y se orquesta con Trigger.dev, con estados de progreso visibles para el usuario.

## Características

- Catálogo data-driven de 6 productos sin cambios estructurales para agregar nuevos.
- Formulario dinámico por producto con validación Zod en frontend y backend.
- Pipeline IA asíncrono: texto (Gemini) → resultado → imagen (Hugging Face).
- Entrega de resultado con polling, preview, descarga directa (txt, imagen y PDF) y reintento desde error.
- Panel admin/soporte protegido con token y cookie de sesión firmada (HMAC-SHA256).
- Flujo del usuario sin base de datos: catálogo estático y pedidos en memoria con cookies firmadas.

## Detalles técnicos

- Next.js 15 (App Router), React 19 y TypeScript estricto.
- PostgreSQL con Prisma para el panel admin y persistencia best-effort.
- Trigger.dev para orquestación con fallback inline, IA con proveedores aislados detrás de interfaces.
- Tests con Vitest (~140 tests) y Playwright E2E; CI con GitHub Actions.

## Resultado

MVP completo en producción en https://app-random-dreams.vercel.app.