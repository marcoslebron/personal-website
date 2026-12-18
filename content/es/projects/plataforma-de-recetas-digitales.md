---
title: Plataforma de recetas digitales
description: Una plataforma multi-tenant para médicos, farmacias, pacientes y administradores, con firmas, alertas de interacciones y sugerencias asistidas por IA.
kind: EZRx Technologies · Salud
stack: [ASP.NET Core 9, Next.js, TypeScript, EF Core, Azure]
order: 2
translationKey: digital-prescriptions
---

## Contexto

En EZRx Technologies ayudé a modernizar una plataforma multi-tenant de recetas digitales que usan médicos, farmacias, pacientes y administradores.

## En qué trabajé

- acceso aislado por tenant, permisos por rol, autenticación con JWT y rotación de refresh tokens
- un modelo de dominio de 33 entidades con EF Core
- firmas de recetas, códigos QR y registros de dispensación
- alertas de interacciones entre medicamentos, sugerencias asistidas por IA y paneles de riesgo clínico
- un patrón Outbox con workers en segundo plano, secretos en Azure Key Vault y logs estructurados, para que la operación sea resiliente
