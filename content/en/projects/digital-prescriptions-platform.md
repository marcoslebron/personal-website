---
title: Digital prescriptions platform
description: A multi-tenant platform for doctors, pharmacies, patients and administrators, with signatures, interaction alerts and AI-assisted suggestions.
kind: EZRx Technologies · Healthcare
stack: [ASP.NET Core 9, Next.js, TypeScript, EF Core, Azure]
order: 2
translationKey: digital-prescriptions
---

## Context

At EZRx Technologies I helped modernize a multi-tenant digital prescription platform used by doctors, pharmacies, patients and administrators.

## What I worked on

- tenant-isolated access, role-based permissions, JWT authentication and refresh-token rotation
- a 33-entity domain model with EF Core
- prescription signatures, QR codes and dispensing logs
- medication interaction alerts, AI-assisted suggestions and clinical risk dashboards
- an Outbox Pattern with background workers, secrets in Azure Key Vault and structured logging, so operations stay resilient
