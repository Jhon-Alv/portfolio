---
title: "Enterprise knowledge copilot"
tagline: "RAG agent with LangGraph, subagents and MCP to query the internal knowledge of a logistics operation."
categories: [ai]
year: "2026"
role: "Agent design, backend and full-stack integration"
stack: ["LangGraph", "Qdrant", "Azure AI Foundry", "MCP", "Spring Boot", "React", "Azure"]
cover: rag
order: 1
featured: true
confidential: true
---

## Context

Corporate project for a company in the logistics sector: operational knowledge —procedures, documents and training videos— was scattered and hard to find quickly. The Digital Innovation team built a knowledge copilot to query that corpus in natural language.

## The challenge

Answering with useful context and reliable sources requires controlling the conversation flow, orchestrating external tools and covering content that does not live only in text. The copilot also had to add new capabilities without breaking what was already running in production.

## My role and approach

- **Agent orchestration:** designed and implemented the copilot and led the migration of its agents from LangChain to LangGraph to improve flow control and conversational state.
- **Specialized subagents:** orchestrated subagents that handle different parts of the response flow.
- **Tool integration:** built an MCP Server with API Key authentication and its MCP Client so the copilot can orchestrate external tools.
- **Multimodal search:** built a video indexing pipeline in Qdrant with speech and vision models from Azure AI Foundry for semantic search over what is said and shown on screen.
- **Interface:** built the React views that consume the backend REST APIs.

## Results

The copilot moved to a stateful graph that is easier to control and extend, added semantic video search and connected external tools through MCP. The work was integrated with the team\u2019s Spring Boot backend and Azure infrastructure.

> **Confidentiality note:** this is a corporate project, so this case study does not include the client\u2019s name, repositories, screenshots or internal operational details.
