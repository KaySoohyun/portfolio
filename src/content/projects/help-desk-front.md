---
title: "Auto Help Desk — Web"
description: "Consola operativa SaaS multi-tenant donde los agentes resuelven tickets con base de conocimiento y asistencia LLM responsable."
pubDate: 2026-07-20
emoji: "🎛️"
tags: ["Next.js", "TypeScript", "IA"]
repo: "https://github.com/KaySoohyun/auto_help_desk-front"s
---

# Auto Help Desk — Web

Frontend de la consola operativa de soporte SaaS multi-tenant donde los agentes resuelven tickets con base de conocimiento y asistencia LLM responsable. El backend FastAPI es la fuente de verdad y el navegador solo consume vía BFF.

## Características

- Gestión de tickets con filtros en la URL, hilo de conversación, SLA, prioridad y tags.
- Asistente LLM responsable: clasifica, resume y sugiere respuestas con streaming SSE y banner de riesgos.
- Base de conocimiento con flujo draft/published/archived y versionado.
- Panel de administración con RBAC y políticas de IA por tenant.
- Auditoría con filtros en la URL, detalle JSON y export CSV.
- Portal de personas (B2C) aislado por tenant.

## Detalles técnicos

- Next.js 16 (App Router), React 19 y TypeScript estricto.
- Tailwind CSS 4 + shadcn/ui, TanStack Query y Zustand.
- Sesión con tokens en cookies HttpOnly y CSRF con double-submit.
- BFF: el navegador nunca llama a FastAPI directamente, solo pasa por `/api/bff/*`.

## Resultado

Una consola donde el humano manda, el LLM sugiere y la PII se enmascara por defecto.