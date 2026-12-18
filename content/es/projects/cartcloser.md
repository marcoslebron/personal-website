---
title: CartCloser
description: Un SaaS multi-tenant que recupera carritos abandonados de Shopify con automatización por WhatsApp.
kind: Fundador e ingeniero único · 2025 – hoy
stack: [NestJS, PostgreSQL, n8n, Twilio, Shopify, Docker, AWS]
order: 1
translationKey: cartcloser
---

## Qué es

CartCloser ayuda a las tiendas de Shopify a recuperar a los clientes que dejan productos en el carrito. Cuando un carrito se abandona, la tienda contacta al cliente por WhatsApp, el canal donde muchos compradores ya hablan con los negocios.

## Qué construí

Fundé el producto y soy su único ingeniero, así que lo llevo de punta a punta:

- un backend multi-tenant en NestJS y PostgreSQL, para que muchas tiendas compartan la plataforma con sus datos separados
- webhooks de Shopify que detectan los carritos abandonados en el momento
- mensajes por WhatsApp a través de Twilio, orquestados con flujos de n8n
- despliegue en contenedores con Docker en AWS
