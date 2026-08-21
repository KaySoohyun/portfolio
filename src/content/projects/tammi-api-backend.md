---
title: "Tammi API"
description: "Backend REST monolítico modular (FastAPI) para la gestión de turnos de un salón de belleza: catálogo, disponibilidad, citas y notificaciones."
pubDate: 2026-08-05
emoji: "💈"
tags: ["Python", "FastAPI", "PostgreSQL"]
link: "https://api-backend-rho-vert.vercel.app/docs"
repo: "https://github.com/beauty-booking-app/api-backend"
---

# Tammi API

Backend REST monolítico modular (Python / FastAPI) que gestiona los turnos de un salón de belleza: catálogo de servicios con tipos/subtipos, disponibilidad de agenda, citas de clientes, archivos, notificaciones y configuración del negocio. Es la fuente de verdad consumida por el web client (reservas) y el panel de administración.

## Características

- Catálogo público de servicios con tipos/subtipos, imágenes de referencia y precios.
- Disponibilidad por calendario y slots, con validación previa antes de confirmar la cita.
- Citas multi-servicio: precio congelado al crearlas, historial, reprogramación y cancelación con reglas de negocio.
- Autenticación JWT con access + refresh revocable y roles Public / Cliente / Admin.
- Recordatorios automáticos vía jobs internos, marcado de no-show y notificaciones por dispositivo.
- Módulos de admin: agenda, ABM de servicios, usuarios, clientes, horarios, feriados y settings.

## Detalles técnicos

- Python 3.12, FastAPI + Uvicorn, SQLAlchemy 2.x declarativo y Pydantic v2.
- PostgreSQL en producción con migraciones Alembic.
- Arquitectura en capas separadas (routers, services, repositories, models y schemas).
- Tests con pytest sobre SQLite en memoria, suite completa en verde.

## Resultado

Una API documentada con OpenAPI/Swagger y reglas de negocio estrictas: sin solapamientos de agenda, cancelaciones solo cuando corresponde y precio congelado por cita.
