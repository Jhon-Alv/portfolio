---
title: "Reactive Financial System"
tagline: "Reactive microservices to manage customers and financial products with Spring WebFlux, a BFF and MongoDB."
categories: [backend]
year: "2025"
role: "Microservice design, BFF and security"
stack: ["Java", "Spring Boot", "Spring WebFlux", "MongoDB", "OAuth2 / Auth0", "Docker", "Swagger"]
cover: finance
order: 4
featured: true
confidential: false
repo: https://github.com/Jhon-Alv/springboot-sistema-financiero-microservicio
---

## Context

Financial system for managing customers and financial products, designed as a microservices solution with non-blocking programming for high-concurrency scenarios.

## The challenge

Compose customer and product information from independent services without coupling the consumer, while keeping security, traceability and a reproducible environment.

## My role and approach

- **Architecture:** a BFF that centralizes access to combined information, with one microservice for customers and another for products.
- **Reactivity:** Spring Boot and Spring WebFlux for a non-blocking stack.
- **Data and security:** MongoDB for persistence. OAuth2 with Auth0 and JWT to protect the endpoints.
- **Operations:** per-request tracing with `X-Correlation-Id`, interactive documentation with Swagger UI and orchestration with Docker Compose.

## Results

Three services —BFF, customers and products— that start together with Docker Compose, with centralized security on Auth0, interactive documentation and per-request tracing. The repository is public.
