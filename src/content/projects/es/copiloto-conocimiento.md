---
title: "Copiloto de conocimiento corporativo"
tagline: "Agente RAG con LangGraph, subagentes y MCP para consultar el conocimiento interno de una operación logística."
categories: [ai]
year: "2026"
role: "Diseño de agentes, backend e integración full-stack"
stack: ["LangGraph", "Qdrant", "Azure AI Foundry", "MCP", "Spring Boot", "React", "Azure"]
cover: rag
order: 1
featured: true
confidential: true
---

## Contexto

Proyecto corporativo para una empresa del sector logístico: el conocimiento operativo —procedimientos, documentos y videos de capacitación— estaba disperso y costaba encontrarlo rápido. El equipo de Innovación Digital construyó un copiloto de conocimiento para consultar ese corpus en lenguaje natural.

## El reto

Responder con contexto útil y fuentes confiables exige controlar el flujo de la conversación, orquestar herramientas externas y cubrir contenido que no vive solo en texto. Además, el copiloto debía sumar capacidades nuevas sin romper lo que ya funcionaba en producción.

## Mi rol y enfoque

- **Orquestación de agentes:** diseñé e implementé el copiloto y lideré la migración de los agentes de LangChain a LangGraph para mejorar el control de flujo y el estado conversacional.
- **Subagentes especializados:** orquesté subagentes que resuelven distintas partes del flujo de respuesta.
- **Integración con herramientas:** construí un MCP Server con autenticación por API Key y su MCP Client para que el copiloto orqueste herramientas externas.
- **Búsqueda multimodal:** desarrollé un pipeline de indexación de videos en Qdrant con modelos de voz y visión de Azure AI Foundry para búsqueda semántica sobre lo dicho y lo mostrado en pantalla.
- **Interfaz:** desarrollé las vistas en React que consumen las APIs REST del backend.

## Resultados

El copiloto pasó a un grafo con estado más fácil de controlar y extender, incorporó búsqueda semántica sobre video y conectó herramientas externas mediante MCP. El trabajo se integró con el backend en Spring Boot y la infraestructura en Azure del equipo.

> **Nota de confidencialidad:** por tratarse de un proyecto corporativo, esta ficha no incluye el nombre del cliente, repositorios, capturas ni detalles internos de la operación.
