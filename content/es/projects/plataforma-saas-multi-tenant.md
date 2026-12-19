---
title: Plataforma SaaS multi-tenant
description: Una plataforma full-stack consciente del tenant, diseñada alrededor del acceso por roles, el seguimiento de progreso y límites de servicio escalables.
kind: Estudio de arquitectura
stack: [React, TypeScript, Node.js, PostgreSQL, AWS]
order: 4
translationKey: multi-tenant-saas
---

## Resumen

Este proyecto explora la arquitectura de una plataforma SaaS multi-tenant para organizaciones que necesitan límites claros entre tenants, acceso por roles y un comportamiento que escale.

El objetivo era modelar un sistema capaz de atender a varias organizaciones dentro del mismo producto, con un aislamiento fuerte de los datos y un camino limpio para crecer.

## El problema

Muchos SaaS nacen como aplicaciones de un solo tenant y sufren cuando la complejidad crece. El reto principal no es solo guardar datos por tenant, sino asegurar que el contexto del tenant fluya de forma consistente por la autenticación, la autorización, los servicios y la persistencia.

## Enfoque

Diseñé la aplicación alrededor de unos pocos principios:

- el contexto del tenant se resuelve al principio del ciclo de la petición
- la autorización tiene en cuenta el rol y el tenant
- la navegación del frontend refleja experiencias acotadas al tenant
- los servicios del backend no filtran asuntos entre tenants
- las consultas a la base de datos se acotan explícitamente por tenant

## Arquitectura

### Frontend

El frontend se diseñó con React y TypeScript, con una estructura modular que separa los flujos conscientes del tenant de los elementos de interfaz reutilizables.

Aspectos clave:

- un shell de aplicación autenticado
- rutas según el rol
- paneles por organización
- interfaces de seguimiento de progreso
- límites entre componentes fáciles de mantener

### Backend

El backend se modeló con Node.js y TypeScript, con límites de servicio organizados alrededor de operaciones conscientes del tenant.

Aspectos importantes:

- middleware de resolución del tenant
- autorización por roles
- recursos acotados a la organización
- patrones de servicio fáciles de auditar
- compatibilidad futura con procesamiento asíncrono de tareas

## Modelo de datos

Entidades principales:

- Tenant
- User
- Membership
- Patient
- Program
- Progress Record

Así un usuario puede pertenecer a una organización mientras la propiedad y la visibilidad de los recursos quedan claramente acotadas.

## Retos

El mayor reto en sistemas multi-tenant es la consistencia. Es fácil aplicar las restricciones del tenant en algunos sitios y olvidarlas en otros, y eso crea riesgos de seguridad y de mantenimiento.

Otro reto es mantener simple el frontend mientras refleja reglas por tenant y distintos roles de usuario.

## Lecciones aprendidas

La arquitectura multi-tenant no es solo un asunto de base de datos. Hay que tratarla desde el principio como un asunto de producto, de seguridad y de diseño de servicios.

Unos límites fuertes desde el inicio hacen mucho más fácil escalar después.
