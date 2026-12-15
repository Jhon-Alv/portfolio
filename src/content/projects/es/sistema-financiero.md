---
title: "Sistema Financiero Reactivo"
tagline: "Microservicios reactivos para gestionar clientes y productos financieros con Spring WebFlux, BFF y MongoDB."
categories: [backend]
year: "2025"
role: "Diseño de microservicios, BFF y seguridad"
stack: ["Java", "Spring Boot", "Spring WebFlux", "MongoDB", "OAuth2 / Auth0", "Docker", "Swagger"]
cover: finance
order: 4
featured: true
confidential: false
repo: https://github.com/Jhon-Alv/springboot-sistema-financiero-microservicio
---

## Contexto

Sistema financiero para la gestión de clientes y productos financieros, diseñado como una solución de microservicios con programación no bloqueante para escenarios de alta concurrencia.

## El reto

Componer la información de clientes y productos desde servicios independientes sin acoplar al consumidor, manteniendo seguridad, trazabilidad y un entorno reproducible.

## Mi rol y enfoque

- **Arquitectura:** BFF que centraliza el acceso a la información combinada, con un microservicio de clientes y otro de productos.
- **Reactividad:** Spring Boot y Spring WebFlux para un stack no bloqueante.
- **Datos y seguridad:** MongoDB como persistencia. OAuth2 con Auth0 y JWT para proteger los endpoints.
- **Operación:** trazas por request con `X-Correlation-Id`, documentación interactiva con Swagger UI y orquestación con Docker Compose.

## Resultados

Tres servicios —BFF, clientes y productos— que se levantan juntos con Docker Compose, con seguridad centralizada en Auth0, documentación interactiva y trazabilidad por request. El repositorio es público.
