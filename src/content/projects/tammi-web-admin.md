---
title: "Tammi — Panel de Administración"
description: "Dashboard operativo (Angular) para la gestión interna del salón: agenda del día, calendario, catálogo de servicios, horarios y recordatorios."
pubDate: 2026-08-10
emoji: "📊"
tags: ["Angular", "TypeScript", "Tailwind"]
link: "https://tammi-admin.vercel.app"
repo: "https://github.com/beauty-booking-app/web-admin"
---

# Tammi — Panel de Administración

Panel de administración web del salón de belleza Tammi: un dashboard operacional para la gestión interna — agenda del día, turnos, catálogo de servicios, horarios operativos y recordatorios a clientes. Consume la misma API REST FastAPI que el web client.

## Características

- Agenda del día como dashboard principal y calendario por semana y mes.
- Gestión del catálogo de servicios con tipos, subtipos y precios.
- Configuración de horarios operativos y ausencias.
- Recordatorios por WhatsApp y dashboard de analytics del negocio.
- Exportación de la agenda en PDF.
- Login con JWT, renovación automática del access token en 401 y guard de rutas.

## Detalles técnicos

- Angular 22 (standalone components, CSR) con TypeScript estricto y Angular Signals para estado local.
- Tailwind CSS 4 vía PostCSS; RxJS solo para flujos HTTP complejos.
- Vitest + jsdom para tests unitarios y build con @angular/build:application.
- Lazy loading por feature y cumplimiento WCAG 2.1 AA.
- Desarrollo spec-driven: cada feature versiona su spec, plan y tareas.

## Resultado

Un panel donde una persona gestiona todo el negocio desde un solo lugar, con integración real contra el backend FastAPI.
