---
title: "RoomioHub"
tagline: "Multi-tenant B2B SaaS to centralize room availability, housekeeping and revenue for high-turnover hostels."
categories: [fullstack]
year: "2025"
role: "Multi-tenant architecture, backend and frontend"
stack: ["Java 21", "Spring Boot", "Angular", "PostgreSQL", "Tailwind CSS", "JWT", "Docker", "AWS EC2", "Ansible"]
cover: roomiohub
order: 3
featured: true
confidential: false
repo: https://github.com/Jhon-Alv/roomiohub
---

## Context

RoomioHub was created to bring order to high-turnover hostels: real-time room availability, housekeeping idle time and revenue control. It is a B2B SaaS product designed so each manager can run the business from a single dashboard.

## The challenge

Serve multiple businesses from a single application while keeping each hotel\u2019s data isolated per tenant, without giving up development speed to reach a working MVP.

## My role and approach

- **Architecture:** designed the platform as a **pragmatic modular monolith**, with isolated business domains and a straightforward `controller → service → repository` flow. **Multi-tenant** isolation is handled per tenant inside the same application.
- **Backend:** Java 21 and Spring Boot 4 with Spring Security and JWT, Spring Data JPA, validation, MapStruct and PostgreSQL 16, with Docker Compose for the local environment.
- **Frontend:** Angular 19 with Tailwind CSS v4 and Chart.js for the admin dashboard, with availability and housekeeping as the core flows.
- **Deployment:** AWS EC2 and automation with Ansible. The monorepo also includes a landing page built with Astro.

## Results

A multi-tenant MVP with separated business domains, a PostgreSQL database and a repeatable deployment flow on AWS. The monorepo code and documentation are public.
