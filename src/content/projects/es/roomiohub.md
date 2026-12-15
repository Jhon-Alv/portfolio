---
title: "RoomioHub"
tagline: "SaaS B2B multi-tenant para centralizar la disponibilidad, limpieza e ingresos de hostales con alta rotación."
categories: [fullstack]
year: "2025"
role: "Arquitectura multi-tenant, backend y frontend"
stack: ["Java 21", "Spring Boot", "Angular", "PostgreSQL", "Tailwind CSS", "JWT", "Docker", "AWS EC2", "Ansible"]
cover: roomiohub
order: 3
featured: true
confidential: false
repo: https://github.com/Jhon-Alv/roomiohub
---

## Contexto

RoomioHub nace para ordenar la operación de hostales con alta rotación: disponibilidad de habitaciones en tiempo real, tiempos muertos de limpieza y control de ingresos. Es un producto SaaS B2B pensado para que cada administrador gestione su negocio desde un solo panel.

## El reto

Ofrecer una sola aplicación a múltiples negocios manteniendo los datos de cada hotel aislados por inquilino, sin sacrificar velocidad de desarrollo para llegar a un MVP funcional.

## Mi rol y enfoque

- **Arquitectura:** diseñé la plataforma como **monolito modular pragmático**, con dominios de negocio aislados y un flujo directo `controller → service → repository`. El aislamiento **multi-tenant** se resuelve por inquilino dentro de la misma aplicación.
- **Backend:** Java 21 y Spring Boot 4 con Spring Security y JWT, Spring Data JPA, validación, MapStruct y PostgreSQL 16, con Docker Compose para el entorno local.
- **Frontend:** Angular 19 con Tailwind CSS v4 y Chart.js para el panel de administración, con disponibilidad y limpieza como flujos principales.
- **Despliegue:** AWS EC2 y automatización con Ansible. El monorepo incluye una landing construida con Astro.

## Resultados

Un MVP multi-tenant con dominios separados, base de datos PostgreSQL y un flujo de despliegue repetible en AWS. El código y la documentación del monorepo son públicos.
