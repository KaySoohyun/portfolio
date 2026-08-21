---
title: "Auto Help Desk API"
description: "Backend multi-tenant (FastAPI) de un agente IA de soporte que clasifica tickets, genera resúmenes y sugiere respuestas editables."
pubDate: 2026-07-05
emoji: "🤖"
tags: ["Python", "FastAPI", "IA"]
repo: "https://github.com/KaySoohyun/auto_help_desk"
---

# Auto Help Desk API

Backend multi-tenant (Python / FastAPI) de un agente IA de soporte: clasifica automáticamente tickets, genera resúmenes y sugiere respuestas editables para los agentes. La IA nunca actúa sola: toda sugerencia es editable y requiere aprobación humana antes de enviarse al cliente.

## Características

- Autenticación JWT/OAuth con tokens rotativos y hash de contraseñas con Argon2.
- Multi-tenant con RBAC (platform_admin, tenant_admin, supervisor, agent, customer).
- API de tickets con filtros, paginación y cifrado AES-GCM de campos sensibles.
- Orquestador LLM compatible con OpenAI Chat Completions (Gemini, OpenRouter, gateways HTTP) con timeouts, reintentos y fallback.
- Pipeline seguro que redacta PII antes de llamar al LLM y valida la salida con schema.
- Guardrails de IA contra prompt injection, auditoría append-only y métricas Prometheus.
- CI/CD con GitHub Actions y releases por tags `vX.Y.Z`.

## Detalles técnicos

- Python 3.12, FastAPI, SQLAlchemy 2.x y Pydantic v2.
- SQLite en local / PostgreSQL en producción.
- Repositorios con filtro por tenant y capas separadas (api, core, models, services, prompts).
- Tests con pytest: auth, multi-tenancy, PII, cifrado, guardrails y red teaming.

## Resultado

Un backend productivo donde el humano manda y el LLM sugiere, con ingeniería de promts versionados y seguridad de primer orden.